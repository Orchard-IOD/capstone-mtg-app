module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  if (!Array.isArray(collection.cards)) {
    errors.push("Cards must be an array.");
    return { errors, warnings };
  }

  collection.cards.forEach((entry, index) => {
    if (!entry.card) {
      errors.push(`Card entry at index ${index} is missing card reference.`);
      return;
    }

    // populated SavedCard check
    if (!entry.card.name) {
      errors.push("A card has no name — card data is corrupted.");
    }
  });

  return { errors, warnings };
};
