module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  // apply rule - Commander collections
  if (collection.type !== "Commander") return { errors, warnings };
  if (!collection.commander) return { errors, warnings };

  // find the commander card within collection
  const commanderCard = collection.cards.find(
    (entry) => entry.card._id.toString() === collection.commander.toString()
  )?.card;


  // if commander card is missing, skip validation
  if (!commanderCard) return { errors, warnings };

  // store commander's color identity 
  const commanderColors = new Set(commanderCard.colorIdentity || []);

  // card in the collection
  for (const entry of collection.cards || []) {
    const cardColors = entry.card?.colorIdentity || [];
    
    // check each card's colors are within the commander's colors
    for (const color of cardColors) {
      if (!commanderColors.has(color)) {
        errors.push(`"${entry.card.name}" is outside the commander's color identity.`);
        break;
      }
    }
  }

  // return validation results
  return { errors, warnings };
};
