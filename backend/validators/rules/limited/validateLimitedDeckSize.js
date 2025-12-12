module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  const cards = collection.cards || [];

  if (cards.length < 40) {
    errors.push("Standard decks must contain at least 60 cards.");
  }

  return { errors, warnings };
};
