module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  const commanderDeck = new Set();

  for (const card of collection.cards) {
    if (commanderDeck.has(card.scryfallId)) {
      errors.push(`"${card.name}" violates Commander singleton rule.`);
    }
    commanderDeck.add(card.scryfallId);
  }

  return { errors, warnings };
};
