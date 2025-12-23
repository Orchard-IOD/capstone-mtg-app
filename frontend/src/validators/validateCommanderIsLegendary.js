export default function validateCommanderIsLegendary(card) {
  return card.typeLine.includes("Legendary") && card.typeLine.includes("Creature");
}