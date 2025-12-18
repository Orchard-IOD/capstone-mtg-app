// validators/rules/commander/validateCommanderDeckSize.js

module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  // Only apply to Commander decks
  if (collection.type !== "Commander") return { errors, warnings };

  const cards = collection.cards || [];

  // If no cards added yet, skip further size validation
  if (cards.length < 1) return { errors, warnings };

  // Count total cards including quantities
  const totalCards = cards.reduce((sum, entry) => sum + (entry.quantity || 0), 0);

  if (totalCards < 100) {
    warnings.push(`Commander deck must contain exactly 100 cards, found ${totalCards}.`);
  } else if (totalCards > 100) {
    errors.push(`Commander deck cannot exceed 100 cards, found ${totalCards}.`);
  }

  return { errors, warnings };
};
