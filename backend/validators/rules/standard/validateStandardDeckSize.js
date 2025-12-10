module.exports = function validateStandardDeckSize(payload) {
  const size = payload.cards.length;
  if (size < 60) return { valid: false, message: "Standard deck must be at least 60 cards." };
  if (size > 200) return { valid: false, message: "Deck too large. Limit is 200 cards." };
  return { valid: true };
};
