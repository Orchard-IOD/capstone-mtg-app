const BASIC_LAND_NAMES = ["Plains", "Island", "Swamp", "Mountain", "Forest", "Wastes"];

module.exports = (collection) => {
  const errors = [];
  const warnings = [];

   const BASIC_LAND_NAMES = ["Plains", "Island", "Swamp", "Mountain", "Forest", "Wastes"];

  // rule to Commander collections
  if (collection.type !== "Commander") return { errors, warnings };

  // check each card in collection
  for (const entry of collection.cards || []) {
    const card = entry.card;
    const quantity = entry.quantity ?? 1;

    // skip invalid or missing card entries
    if (!card) continue;
    // basic lands are allowed in unlimited quantities
    if (BASIC_LAND_NAMES.includes(card.name)) continue;

    // non-basic cards must be singleton (only 1 copy)
    if (quantity > 1) {
      errors.push(`"${card.name}" violates Commander singleton rule (found ${quantity}).`);
    }
  }

  return { errors, warnings };
};

 