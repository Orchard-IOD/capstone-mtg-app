const Models = require("../models");
const scryfall = require("../services/scryfallService");

exports.searchCards = async (req, res) => {
  try {
    const cards = await scryfall.searchCards(req.query);
    res.json(cards);
  } catch (error) {
    console.error("Search error", error);
    res.status(500).json({ message: "Error searching cards", error });
  }
};

exports.getCardById = async (req, res) => {
  try {
    const card = await scryfall.getCardById(req.params.id);
    res.json(card);
  } catch (error) {
    console.error("Get card error", error);
    res.status(500).json({ message: "Error fetching card", error });
  }
};

exports.saveCard = async (req, res) => {
  try {
    const { userId, card } = req.body;

    if (!userId || !card) {
      return res.status(400).json({ message: "userId is required" });
    }

    const cardToSave = {
      userId: userId,
      scryfallId: card.id,
      name: card.name,
      manaCost: card.mana_cost,
      cmc: card.cmc,
      typeLine: card.type_line,
      setId: card.set_id,
      set: card.set,
      setName: card.set_name,
      imageUrl: card.image_uris?.normal || "",
      smallImageUrl: card.image_uris?.small || "",
      purchaseUris: {
        tcgplayer: card.purchase_uris?.tcgplayer || "",
        cardmarket: card.purchase_uris?.cardmarket || "",
        cardhoarder: card.purchase_uris?.cardhoarder || "",
      },
      quantity: card.quantity || 1,
    };

    // FIXED MODEL NAME
    const saved = await Models.SavedCard.create(cardToSave);

    // FIXED WRONG VARIABLE NAME
    await Models.User.findByIdAndUpdate(userId, {
      $addToSet: { savedCards: saved._id }
    });

    res.json(saved);

  } catch (error) {
    console.error("Save error", error);
    res.status(500).json({ message: "Error saving card" });
  }
};

exports.getSavedCards = async (req, res) => {
  try {
    const { userId } = req.params;
    // console.log(userId);

    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    const cards = await Models.SavedCard.find({ userId: userId });
    res.json(cards);
  } catch (error) {
    console.error("Get saved cards error", error);
    res.status(500).json({ message: "Error fetching saved cards", error });
  }
};
