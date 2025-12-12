module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  for (const card of collection.cards || []) {
    if (card.quantity !== undefined && card.quantity <= 0) {
      errors.push(`"${card.name}" has invalid quantity: ${card.quantity}.`);
    }
  }

  return { errors, warnings };
};
