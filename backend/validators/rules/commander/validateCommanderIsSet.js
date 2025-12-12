module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  const { setId, cards } = collection;

  // skip rule if collection does not enforce set restrictions
  if (!setId) return { errors, warnings };

  for (const card of cards || []) {
    if (card.setId !== setId) {
      errors.push(
        `"${card.name}" is not from the required set "${setId}".`
      );
    }
  }

  return { errors, warnings };
};
