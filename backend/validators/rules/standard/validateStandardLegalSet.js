const standardLegalSets = ["MKM", "OTJ", "WOE", "LTR"]; // Example

module.exports = function legalSetValidator(payload) {
  for (const card of payload.cards) {
    if (!standardLegalSets.includes(card.set)) {
      return {
        valid: false,
        message: `Card "${card.name}" is not legal in the current Standard rotation.`
      };
    }
  }

  return { valid: true };
};
