module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  const cards = collection.cards || [];

  if (cards.length < 60) {
    errors.push("Modern decks must contain at least 60 cards.");
  }

  return { errors, warnings };
};
