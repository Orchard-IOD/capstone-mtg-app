module.exports = function validateCommanderIsSet(payload) {
  const { setId } = payload;

  // skip check if not using sets
  if (!setId) return { valid: true };

  for (const card of payload.cards) {
    if (card.setId !== setId) {
      return {
        valid: false,
        message: `Card "${card.name}" is not from the required set "${setId}".`
      };
    }
  }

  return { valid: true };
};
