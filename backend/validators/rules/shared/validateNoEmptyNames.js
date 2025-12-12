module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  for (const card of collection.cards || []) {
    if (!card.name || card.name.trim() === "") {
      errors.push("A card has no name — card data is corrupted.");
    }
  }

  return { errors, warnings };
};
