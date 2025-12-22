const scryfallService = require("../services/scryfallService");

exports.searchCards = async (req, res) => {
  try {
    const { q } = req.query;
    const cards = await scryfallService.searchScryfallCards(q);
    res.json(cards);
  } catch (err) {
    res.status(500).json({ message: "Scryfall search failed", error: err.message });
  }
};

exports.getScryfallCard = async (req, res) => {
  try {
    const { sfCardid } = req.params;
    const card = await scryfallService.getCardById(sfCardid);
    res.json(card);
  } catch (err) {
    res.status(404).json({ message: "Scryfall card not found" });
  }
};
