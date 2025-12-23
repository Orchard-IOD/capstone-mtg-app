const banned = [
    "Abuelo's Awakening",
    "Cori-Steel Cutter",
    "Heartfire Hero",
    "Hopeless Nightmare",
    "Monstrous Rage",
    "Proft's Eiditic Memory",
    "Screaming Nemesis",
    "This Town Ain't Big Enough",
    "Up the Beanstalk",
    "Vivi Ornitier"
];

module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  for (const entry of collection.cards) {
    const card = entry.card;
    if (!card) continue;

    if (banned.includes(card.name)) {
      errors.push(`"${card.name}" is banned in Standard.`);
    }
  }

  return { errors, warnings: [] };
};