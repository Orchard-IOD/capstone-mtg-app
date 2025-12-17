const rules = require("./index"); // load all rule functions

module.exports = function validateCollection(collection, options = {}) {
  // result containers
  const errors = [];
  const warnings = [];

  const { skipCommanderValidation = false } = options;

  const typeKey = collection.type.toLowerCase(); // normalize type

  // Helper to run a group safely
  const runGroup = (groupKey) => {
    if (!rules[groupKey]) return;

    for (const ruleFn of rules[groupKey]) {
      const result = ruleFn(collection, options); // pass options
      if (result?.errors?.length) errors.push(...result.errors);
      if (result?.warnings?.length) warnings.push(...result.warnings);
    }
  };

  // Shared rules
  runGroup("shared");

  // Type-specific rules
  runGroup(typeKey);

  // TEMP: commander validation
  if (!skipCommanderValidation && typeKey === "commander") {
    if (!collection.commander) {
      errors.push("Commander must be set before validation.");
      // Stop further commander checks if no commander set
      return { errors, warnings };
    }

    // Find the commander card in the collection
    const commanderCard = collection.cards.find(
      (entry) => entry.card._id.toString() === collection.commander.toString()
    )?.card;

    if (!commanderCard) {
      errors.push("Commander card not found in collection.");
      return { errors, warnings };
    }

    if (
      !commanderCard.typeLine.includes("Legendary") ||
      !commanderCard.typeLine.includes("Creature")
    ) {
      errors.push("Commander must be a legendary creature.");
    }
  }

  // Quantity auto-trim (backend safety net)
  const maxCopiesMap = {
    commander: 1,
    standard: 4,
    modern: 4,
    limited: 4,
    decklist: 4,
    setcollection: Infinity,
    generalcollection: Infinity,
    binder: Infinity,
  };

  const maxCopies = maxCopiesMap[typeKey] ?? Infinity;

  collection.cards.forEach((entry) => {
    if (entry.quantity > maxCopies) {
      warnings.push({
        code: "MAX_COPIES_EXCEEDED",
        cardId: entry.card.toString(),
        allowed: maxCopies,
        actual: entry.quantity,
        collectionType: collection.type,
        message: `Quantity exceeds max allowed for ${collection.type}. Trimmed to ${maxCopies}.`,
      });

      // trim
      entry.quantity = maxCopies;
    }
  });

  return { errors, warnings, collection };
};
