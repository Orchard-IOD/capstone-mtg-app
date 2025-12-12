const legalSets = [
  "woe", "otj", "mkm", "mh3", "blb"
];

module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  collection.cards.forEach(card => {
    if (!legalSets.includes(card.set))
      errors.push(`"${card.name}" is not from a Standard legal set.`);
  });

  return { errors, warnings: [] };
};


//update  currently legal Standard format - December 2025
