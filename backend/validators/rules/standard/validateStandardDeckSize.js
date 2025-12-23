module.exports = (collection, options = {}) => {
  const errors = [];
  const warnings = [];

  if (options.partial) {
    return { errors, warnings };
  }

  const totalCards = (collection.cards || []).reduce(
    (sum, entry) => sum + (entry.quantity || 1),
    0
  );

  if (totalCards < 60) {
    warnings.push("Standard decks must contain at least 60 cards.");
  }

  return { errors, warnings };
};
