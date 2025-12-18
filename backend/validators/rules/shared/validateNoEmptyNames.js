module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  for (const entry of collection.cards || []) {
    if (!entry.card) {
      errors.push("A card reference is missing — card data is corrupted.");
      continue;
    }

    // if (!entry.card.name || entry.card.name.trim() === "") {
    //   errors.push("A card has no name — card data is corrupted.");
    // }
  }

  return { errors, warnings };
};
