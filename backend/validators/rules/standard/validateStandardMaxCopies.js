module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  if (collection.type !== "Standard") return { errors, warnings };

  for (const entry of collection.cards || []) {
    const card = entry.card;
    const quantity = entry.quantity;

    if (!card) continue;

    const isBasicLand =
      card.typeLine?.toLowerCase().includes("basic land");

    if (!isBasicLand && quantity > 4) {
      errors.push(
        `"${card.name}" exceeds the maximum of 4 copies allowed in Standard.`
      );
    }
  }

  return { errors, warnings };
};
