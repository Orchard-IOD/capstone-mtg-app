const rules = require('./index');

module.exports = function validateCollection(collection) {
  const errors = [];
  const warnings = [];

  // 1. Shared rules (apply to all types)
  if (rules.shared) {
    for (const rule of rules.shared) {
      const result = rule.run(collection);
      errors.push(...result.errors);
      warnings.push(...result.warnings);
    }
  }

  // 2. Format-level collections (game formats)
  const formatGroups = ["Commander", "Standard", "Modern", "Limited"];
  if (formatGroups.includes(collection.type)) {
    const groupKey = collection.type.toLowerCase(); // e.g. 'standard'
    if (rules[groupKey]) {
      for (const rule of rules[groupKey]) {
        const result = rule.run(collection);
        errors.push(...result.errors);
        warnings.push(...result.warnings);
      }
    }
  }

  // 3. Card-collection types
  const cardCollectionGroups = [
    "DeckList",
    "SetCollection",
    "GeneralCollection",
    "Binder"
  ];

  if (cardCollectionGroups.includes(collection.type)) {
    const groupKey = collection.type.replace(/([A-Z])/g, m => m.toLowerCase());
    // DeckList → "decklist", SetCollection → "setcollection"
    if (rules[groupKey]) {
      for (const rule of rules[groupKey]) {
        const result = rule.run(collection);
        errors.push(...result.errors);
        warnings.push(...result.warnings);
      }
    }
  }

  return { errors, warnings };
};
