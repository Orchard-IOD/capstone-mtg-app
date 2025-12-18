module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  if (collection.type !== "Commander") return { errors, warnings };
  if (!collection.commander) return { errors, warnings };

  const commanderCard = collection.cards.find(
    (entry) => entry.card._id.toString() === collection.commander.toString()
  )?.card;

  if (!commanderCard) return { errors, warnings };

  if (!commanderCard.typeLine.includes("Legendary") || !commanderCard.typeLine.includes("Creature")) {
    errors.push("Commander must be a legendary creature.");
  }

  return { errors, warnings };
};
