const bannedList = [
  "Ancestral Recall",
  "Black Lotus",
  "Time Walk"
]; // replace with full list later

module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  for (const card of collection.cards || []) {
    if (bannedList.includes(card.name)) {
      errors.push(`Card "${card.name}" is banned in Commander.`);
    }
  }

  return { errors, warnings };
};
