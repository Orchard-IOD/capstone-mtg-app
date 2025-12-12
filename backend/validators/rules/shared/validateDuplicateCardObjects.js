module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  const ids = new Set();

  for (const card of collection.cards || []) {
    if (ids.has(card._id)) {
      warnings.push(`Duplicate card object detected: "${card.name}".`);
    } else {
      ids.add(card._id);
    }
  }

  return { errors, warnings };
};
