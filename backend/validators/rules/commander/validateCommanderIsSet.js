// validators/rules/commander/validateCommanderIsSet.js

module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  // Only applies to Commander collections
  if (collection.type !== "Commander") {
    return { errors, warnings };
  }

  // Commander must be set before validation
  if (!collection.commander) {
    errors.push("Commander must be set before validation.");
  }

  return { errors, warnings };
};
