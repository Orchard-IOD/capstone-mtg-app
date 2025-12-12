const modernBannedList = require("../../../mtgData/ModernBanned")

module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  collection.cards.forEach(card => {
    if (modernBannedList.includes(card.name))
      errors.push(`"${card.name}" is banned in Modern.`);
  });
  return { errors, warnings: [] };
};
