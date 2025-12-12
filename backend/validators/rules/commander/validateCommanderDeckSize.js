module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  const cards = collection.cards || [];

  if (cards.length < 1) {
    errors.push("Commander deck must have at least 1 card.");
  }

  if (cards.length > 100) {
    errors.push("Commander deck cannot exceed 100 cards.");
  }

  return { errors, warnings };
};
