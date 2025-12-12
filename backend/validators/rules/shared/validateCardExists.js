module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  if (!Array.isArray(collection.cards)) {
    errors.push("Cards must be an array.");
    return { errors, warnings };
  }

  collection.cards.forEach((card, index) => {
    if (!card || !card._id) {
      errors.push(`Card at index ${index} is missing or invalid.`);
    }
  });

  return { errors, warnings };
};
