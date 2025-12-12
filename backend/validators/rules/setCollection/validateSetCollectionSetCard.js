module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  for (const card of collection.cards) {
    if (card.setId !== collection.setId)
      errors.push(`"${card.name}" is not from set ${collection.setId}.`);
  }

  return { errors, warnings: [] };
};
