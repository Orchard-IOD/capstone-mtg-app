module.exports = function validateCommanderColors(payload) {
  const commander = payload.cards.find(
    c => c.typeLine?.includes("Legendary") && c.typeLine?.includes("Creature")
  );

  if (!commander) {
    return { valid: false, message: "Commander deck must have a legendary creature as commander." };
  }

  const commanderColors = new Set(commander.colors || []);

  for (const card of payload.cards) {
    const cardColors = card.colors || [];
    for (const c of cardColors) {
      if (!commanderColors.has(c)) {
        return {
          valid: false,
          message: `Card "${card.name}" is outside the commander's color identity.`
        };
      }
    }
  }

  return { valid: true };
};
