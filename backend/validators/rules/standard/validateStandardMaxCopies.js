module.exports = function validateStandardMaxCopies(payload) {
  const counts = {};

  for (const card of payload.cards) {
    const id = card.scryfallId;
    counts[id] = (counts[id] || 0) + 1;

    if (counts[id] > 4) {
      return {
        valid: false,
        message: `Standard rule: too many copies of "${card.name}". Max is 4.`
      };
    }
  }

  return { valid: true };
};
