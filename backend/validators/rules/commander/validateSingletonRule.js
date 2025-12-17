const BASIC_LAND_NAMES = ["Plains", "Island", "Swamp", "Mountain", "Forest", "Wastes"];

module.exports = (collection, options = {}) => {
  const errors = [];
  const warnings = [];

  if (options.skipCommanderValidation) return { errors, warnings };

  for (const entry of collection.cards || []) {
    const card = entry.card;
    const quantity = entry.quantity ?? 1;

    if (!card) continue;

    if (BASIC_LAND_NAMES.includes(card.name)) continue;

    if (quantity > 1) {
      errors.push(`"${card.name}" violates Commander singleton rule (found ${quantity}).`);
    }
  }

  return { errors, warnings };
};
