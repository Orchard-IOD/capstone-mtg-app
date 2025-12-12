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

  for (const c of collection.cards) {
    if (banned.includes(c.name))
      errors.push(`"${c.name}" is banned in Standard.`);
  }

  return { errors, warnings: [] };
};
