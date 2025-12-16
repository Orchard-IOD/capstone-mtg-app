const rules = require("./index");

module.exports = function validateCollection(collection) {
  const errors = [];
  const warnings = [];

  const typeKey = collection.type.toLowerCase();

  // Helper to run a group safely
  const runGroup = (groupKey) => {
    if (!rules[groupKey]) return;

    for (const ruleFn of rules[groupKey]) {
      const result = ruleFn(collection);

      if (result?.errors?.length) {
        errors.push(...result.errors);
      }

      if (result?.warnings?.length) {
        warnings.push(...result.warnings);
      }
    }
  };

  // Shared rules
  runGroup("shared");

  // Type-specific rules
  runGroup(typeKey);

  // Quantity auto-trim (backend safety net)
  const maxCopiesMap = {
    commander: 1,
    standard: 4,
    modern: 4,
    limited: 4,
    decklist: 4,
    setcollection: Infinity,
    generalcollection: Infinity,
    binder: Infinity
  };

  const maxCopies = maxCopiesMap[typeKey] ?? Infinity;

  collection.cards.forEach(entry => {
    if (entry.quantity > maxCopies) {
      warnings.push({
        code: "MAX_COPIES_EXCEEDED",
        cardId: entry.card.toString(),
        allowed: maxCopies,
        actual: entry.quantity,
        collectionType: collection.type,
        message: `Quantity exceeds max allowed for ${collection.type}. Trimmed to ${maxCopies}.`
      });

      // trim
      entry.quantity = maxCopies;
    }
  });

  return { errors, warnings, collection };
};
