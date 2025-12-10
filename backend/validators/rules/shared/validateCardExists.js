module.exports = function validateCardExists(payload) {
  const { cards } = payload;
  if (!cards || !Array.isArray(cards)) {
    return { valid: false, message: "Cards must be an array." };
  }
  return { valid: true };
};
