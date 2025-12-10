module.exports = function validateCommanderDeckSize(payload) {
  const { cards } = payload;

  if (!cards || cards.length < 1) {
    return { valid: false, message: "Commander deck must have at least 1 card." };
  }

  if (cards.length > 100) {
    return { valid: false, message: "Commander deck cannot exceed 100 cards." };
  }

  return { valid: true };
};
