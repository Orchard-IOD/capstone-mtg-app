// rules/shared/validateCardQuantityLimit.js

module.exports = function validateCardQuantityLimit(collection) {
  const errors = [];
  const warnings = [];

  const maxCopiesMap = {
    commander: 1,
    standard: 4,
    modern: 4,
    limited: 4,
    decklist: 4,
    setcollection: Infinity,
    generalcollection: Infinity,
    binder: Infinity
  };

  const typeKey = collection.type.toLowerCase();
  const maxCopies = maxCopiesMap[typeKey] ?? Infinity;

  collection.cards.forEach(({ card, quantity }) => {
    if (quantity > maxCopies) {
      warnings.push({
        card: card.name,
        quantity,
        max: maxCopies,
        message: `Quantity exceeds max allowed for ${collection.type}`
      });
      // Enforce max copies automatically
      quantity = maxCopies;
    }
  });

  return { errors, warnings };
};
