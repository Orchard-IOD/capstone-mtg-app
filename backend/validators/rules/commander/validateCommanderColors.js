module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  const commander = (collection.cards || []).find(
    (c) =>
      c?.typeLine?.includes("Legendary") && 
      c?.typeLine?.includes("Creature")
  );

  if (!commander) {
    errors.push("Commander deck must have a legendary creature as commander.");
    return { errors, warnings };
  }

  const commanderColors = new Set(commander.colors || []);

  for (const card of collection.cards || []) {
    const cardColors = card.colors || [];
    for (const c of cardColors) {
      if (!commanderColors.has(c)) {
        errors.push(
          `"${card.name}" is outside the commander's color identity.`
        );
        break;
      }
    }
  }

  return { errors, warnings };
};
