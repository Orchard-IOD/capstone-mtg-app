const sharedRules = [
  require("./rules/shared/validateCardExists"),
  require("./rules/shared/validateCardQuantity")
];

// COMMANDER rules
const commanderRules = [
  require("./rules/commander/validateCommanderBannedList"),
  require("./rules/commander/validateCommanderColors"),
  require("./rules/commander/validateCommanderDeckSize"),
  require("./rules/commander/validateCommanderIsLegendary"),
  require("./rules/commander/validateCommanderIsSet"),
  require("./rules/commander/validateSingletonRule")
];

// STANDARD rules
const standardRules = [
  require("./rules/standard/validateStandardDeckSize"),
  require("./rules/standard/validateStandardMaxCopies"),
  require("./rules/standard/validateStandardLegalSet")
];

const validatorMap = {
  Commander: [...sharedRules, ...commanderRules],
  Standard: [...sharedRules, ...standardRules],
  Set: [...sharedRules],    // Add set-specific rules later
  Custom: [...sharedRules]  // Custom has only shared basics for now
};

module.exports = function validateCollection(type, payload) {
  const rules = validatorMap[type];
  if (!rules) return { valid: false, message: "Invalid collection type." };

  for (const rule of rules) {
    const result = rule(payload);
    if (!result.valid) return result;
  }

  return { valid: true };
};
