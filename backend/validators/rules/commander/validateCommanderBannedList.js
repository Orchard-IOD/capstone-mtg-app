// validators/rules/commander/validateCommanderBannedList.js

const BANNED_CARDS = [
  "Ancestral Recall",
  "Black Lotus",
  "Time Walk"
]; // expand later

module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  // Only applies to Commander
  if (collection.type !== "Commander") {
    return { errors, warnings };
  }

  for (const entry of collection.cards || []) {
    const card = entry.card;
    if (!card) continue;

    if (BANNED_CARDS.includes(card.name)) {
      errors.push(`"${card.name}" is banned in Commander.`);
    }
  }

  return { errors, warnings };
};
