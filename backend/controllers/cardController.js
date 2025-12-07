const SavedCard = require("../models/savedCard");
const scryfall = require("../services/scryfallService");

exports.searchCards = async (req, res) => {
  try {
    const cards = await scryfall.searchCards(req.query);
    res.json(cards);
  } catch (error) {
    res.status(500).json({ message: "Error searching cards", error });
  }
};

exports.getCardById = async (req, res) => {
  try {
    const card = await scryfall.getCardById(req.params.id);
    res.json(card);
  } catch (error) {
    res.status(500).json({ message: "Error fetching card", error });
  }
};

exports.saveCard = async (req, res) => {
  try {
    // full Scryfall card object sent from frontend
    const card = req.body;

    const cardToSave = {
      scryfallId: card.id,
      name: card.name,
      manaCost: card.mana_cost,
      cmc: card.cmc,
      typeLine: card.type_line,
      setName: card.set_name,
      imageUrl: card.image_uris?.normal || "",
      smallImageUrl: card.image_uris?.small || "",
      purchaseUris: {
        tcgplayer: card.purchase_uris?.tcgplayer || "",
        cardmarket: card.purchase_uris?.cardmarket || "",
        cardhoarder: card.purchase_uris?.cardhoarder || "",
      },
    };

    const saved = await SavedCard.create(cardToSave);
    res.json(saved);
  } catch (error) {
    console.error("Save error", error);
    res.status(500).json({ message: "Error saving card" });
  }
};

exports.getSavedCards = async (req, res) => {
  try {
    const cards = await SavedCard.find();
    res.json(cards);
  } catch (error) {
    res.status(500).json({ message: "Error fetching saved cards", error });
  }
};
