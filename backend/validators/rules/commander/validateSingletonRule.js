module.exports = function validateSingletonRule(payload) {
  const counts = {};

  for (const card of payload.cards) {
    counts[card.scryfallId] = (counts[card.scryfallId] || 0) + 1;

    if (counts[card.scryfallId] > 1) {
      return {
        valid: false,
        message: `Commander singleton rule violated: "${card.name}" appears more than once.`
      };
    }
  }

  return { valid: true };
};
