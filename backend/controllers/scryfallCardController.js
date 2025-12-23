const scryfallService = require("../services/scryfallService");

exports.searchCards = async (req, res) => {
  try {
    const { q } = req.query; // query from request
    // Call Scryfall service to search cards
    const cards = await scryfallService.searchScryfallCards(q);
    
    // Return matching cards
    res.json(cards);
    // return errors
  } catch (err) {
    res.status(500).json({ message: "Scryfall search failed", error: err.message });
  }
};

// get a single Scryfall card by its Scryfall ID
exports.getScryfallCard = async (req, res) => {
  try {
    const { sfCardid } = req.params; // Scryfall card ID from route params

    // fetch card details from Scryfall
    const card = await scryfallService.getCardById(sfCardid);

    // res card data
    res.json(card);
  } catch (err) {
    // return errors
    res.status(404).json({ message: "Scryfall card not found" });
  }
};
