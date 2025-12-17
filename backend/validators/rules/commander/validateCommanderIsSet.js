// validators/rules/commander/validateCommanderIsSet.js

module.exports = (collection, options = {}) => {
  const errors = [];
  const warnings = [];

  // Skip commander-specific validation if flagged
  // if (options.skipCommanderValidation) return { errors, warnings };

  // Check if a commander has been set
  // if (!collection.commander) {
  //   errors.push("Commander must be set before validation.");
  // }

  return { errors, warnings };
};
