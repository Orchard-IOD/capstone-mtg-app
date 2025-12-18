// validators/collectionValidator.js
const rules = require("./index");

// console.log("Commander rules loaded:", rules["commander"]);

module.exports = function validateCollection(collection) {
  const errors = [];
  const warnings = [];

  const typeKey = collection.type?.toLowerCase();

  const runGroup = (groupKey) => {
    if (!rules[groupKey]) return;

    for (const ruleFn of rules[groupKey]) {
      const result = ruleFn(collection);

      if (result?.errors?.length) errors.push(...result.errors);
      if (result?.warnings?.length) warnings.push(...result.warnings);
    }
  };

  // Shared rules (apply to all)
  runGroup("shared");

  // Type-specific rules (commander / standard / modern / etc)
  runGroup(typeKey);

  return { errors, warnings };
};
