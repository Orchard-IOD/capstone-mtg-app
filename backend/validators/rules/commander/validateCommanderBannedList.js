module.exports = (collection, options = {}) => {
  const errors = [];
  const warnings = [];

  if (options.skipCommanderValidation) return { errors, warnings };

  const cards = collection.cards || [];
  if (cards.length < 1) return { errors, warnings }; // skip if empty for now

  if (cards.length > 100) {
    errors.push("Commander deck cannot exceed 100 cards.");
  }

  return { errors, warnings };
};
