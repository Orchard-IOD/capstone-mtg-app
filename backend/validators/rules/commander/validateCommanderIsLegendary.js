// validators/rules/commander/validateCommanderIsLegendary.js

module.exports = (collection) => {
const errors = [];
const warnings = [];

const { cards } = collection;

if (!Array.isArray(cards) || cards.length === 0) {
errors.push("Commander deck must contain exactly one legendary creature, but no cards were provided.");
return { errors, warnings };
}

// Count Legendary Creatures
const legendaryCards = cards.filter(
c =>
c?.typeLine?.includes("Legendary") &&
c?.typeLine?.includes("Creature")
);

if (legendaryCards.length !== 1) {
errors.push(
`Commander deck must contain exactly one legendary creature, found ${legendaryCards.length}.`
);
}

return { errors, warnings };
};
