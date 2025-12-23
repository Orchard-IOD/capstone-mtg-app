const LEGAL_SETS = ["woe", "otj", "mkm", "mh3", "blb"];

module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  for (const entry of collection.cards) {
    const card = entry.card;
    if (!card || typeof card !== "object") continue;

    if (!card.set) {
      errors.push(`"${card.name}" has no set information.`);
    } else if (!LEGAL_SETS.includes(card.set)) {
      errors.push(`"${card.name}" is not from a Standard legal set.`);
    }
  }

  return { errors, warnings };
};
