module.exports = function validateCommanderIsLegendary(payload) {
  const { cards } = payload;

  const legendaryCount = cards.filter(
    c => c.typeLine?.includes("Legendary") && c.typeLine?.includes("Creature")
  ).length;

  if (legendaryCount !== 1) {
    return { valid: false, message: "Commander deck must contain exactly one legendary creature." };
  }

  return { valid: true };
};
