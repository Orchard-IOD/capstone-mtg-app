module.exports = (collection) => {
  const errors = [];
  const warnings = [];


  if (collection.type !== "Commander") return { errors, warnings };
  if (!collection.commander) return { errors, warnings };

  const commanderCard = collection.cards.find(
    (entry) => entry.card._id.toString() === collection.commander.toString()
  )?.card;


  if (!commanderCard) return { errors, warnings };

  const commanderColors = new Set(commanderCard.colorIdentity || []);

  for (const entry of collection.cards || []) {

    const cardColors = entry.card?.colorIdentity || [];
    for (const color of cardColors) {
      if (!commanderColors.has(color)) {
        errors.push(`"${entry.card.name}" is outside the commander's color identity.`);
        break;
      }
    }
  }

  return { errors, warnings };
};
