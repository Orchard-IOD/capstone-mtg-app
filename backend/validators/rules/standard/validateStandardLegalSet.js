const legalSets = ["woe", "otj", "mkm", "mh3", "blb"];

module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  collection.cards.forEach((entry) => {
    const card = entry.card;

    // if not populated yet, skip legality check
    if (!card || typeof card !== "object") return;

    if (!card.set || !legalSets.includes(card.set)) {
      errors.push(
        `"${card.name}" is not from a Standard legal set.`
      );
    }
  });

  return { errors, warnings };
};
