module.exports = function validateCardQuantity(payload) {
  const { cards } = payload;

  for (const card of cards) {
    if (card.quantity && card.quantity < 0) {
      return { valid: false, message: "Card quantity cannot be negative." };
    }
  }

  return { valid: true };
};