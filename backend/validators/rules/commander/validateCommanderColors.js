module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  console.log("🔍 validateCommanderColors running");

  if (collection.type !== "Commander") return { errors, warnings };
  if (!collection.commander) return { errors, warnings };

  const commanderCard = collection.cards.find(
    (entry) => entry.card._id.toString() === collection.commander.toString()
  )?.card;

  console.log("🧙 Commander:", commanderCard?.name);
  console.log("🎨 Commander colors:", commanderCard?.colors);

  if (!commanderCard) return { errors, warnings };

  const commanderColors = new Set(commanderCard.colors || []);

  for (const entry of collection.cards || []) {
    console.log(
      `🃏 ${entry.card.name} colors:`,
      entry.card.colors
    );

    const cardColors = entry.card?.colors || [];
    for (const color of cardColors) {
      if (!commanderColors.has(color)) {
        errors.push(`"${entry.card.name}" is outside the commander's color identity.`);
        break;
      }
    }
  }

  return { errors, warnings };
};
