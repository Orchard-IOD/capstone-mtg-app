module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  // validation if not a Commander collection
  if (collection.type !== "Commander") return { errors, warnings };
  // check if no commander has been set yet
  if (!collection.commander) return { errors, warnings };

  // find commander card in collection
  const commanderCard = collection.cards.find(
    (entry) => entry.card._id.toString() === collection.commander.toString()
  )?.card;

  // if no commander skip
  if (!commanderCard) return { errors, warnings };

  // commander must be both Legendary and a Creature
  if (!commanderCard.typeLine.includes("Legendary") || !commanderCard.typeLine.includes("Creature")) {
    errors.push("Commander must be a legendary creature.");
  }

  return { errors, warnings };
};
