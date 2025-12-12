module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  const counts = {};
  
  const basicLands = ["Plains", "Island", "Swamp", "Mountain", "Forest"];

  for (const card of collection.cards || []) {
    const name = card.name;
    counts[name] = (counts[name] || 0) + 1;

    if (!basicLands.includes(name) && counts[name] > 4) {
      errors.push(`"${name}" exceeds the Standard maximum of 4 copies.`);
    }
  }

  return { errors, warnings };
};
