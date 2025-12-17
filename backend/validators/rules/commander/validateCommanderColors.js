module.exports = (collection, options = {}) => {
  const errors = [];
  const warnings = [];

  if (options.skipCommanderValidation) return { errors, warnings };

  const commander = collection.commander
    ? (collection.cards || []).find(
        (c) => c?.card?._id?.toString() === collection.commander.toString()
      )?.card
    : null;

  if (!commander) return { errors, warnings };

  const commanderColors = new Set(commander.colors || []);

  for (const entry of collection.cards || []) {
    const cardColors = entry.card?.colors || [];
    for (const c of cardColors) {
      if (!commanderColors.has(c)) {
        errors.push(`"${entry.card.name}" is outside the commander's color identity.`);
        break;
      }
    }
  }

  return { errors, warnings };
};
