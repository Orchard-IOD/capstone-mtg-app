const bannedList = [
    "Ancestral Recall", 
    "Black Lotus", 
    "Time Walk"
]; // add true list later

module.exports = function validateCommanderBannedList(payload) {
  for (const card of payload.cards) {
    if (bannedList.includes(card.name)) {
      return {
        valid: false,
        message: `Card "${card.name}" is banned in Commander.`,
      };
    }
  }
  return { valid: true };
};
