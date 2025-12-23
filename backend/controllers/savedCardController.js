const Models = require("../models");
const scryfallService = require("../services/scryfallService");
const mongoose = require("mongoose")

// helper function- convert string ID to Mongoose ObjectId
const toObjectId = (id) => new mongoose.Types.ObjectId(id);

// search saved cards by name
exports.searchCards = async (req, res) => {
  try {
    const { q } = req.query; // get search query
    const userId = req.user.id; // from JWT middleware

    // build MongoDB query
    let query = { userId };

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // validate query parameter
    if (!q || q.trim() === "") {
      return res.status(400).json({
        message: "Query parameter 'q' is required"
      });
    }

    // case-insensitive search by card name
    if (q) {
      query.name = { $regex: q, $options: "i" }; // case-insensitive
    }

    // execute query
    const cards = await Models.SavedCard.find(query);

    // return cards
    res.json(cards);
  } catch (error) {
    // log and return response error
    console.error("Saved card search error:", error);
    res.status(500).json({
      message: "Error searching saved cards",
      error
    });
  }
};

// get a single saved card by ID
exports.getCardById = async (req, res) => {
  try {
    const { id } = req.params; // card ID from route params
    const userId  = toObjectId(req.user.id); // convert user ID to ObjectId

    // find card
    const card = await Models.SavedCard.findOne({ _id: id, userId });

    if (!card) {
      return res.status(404).json({
        message: "Card not found"
      });
    }

    // return card
    res.json(card);
  } catch (error) {
    // log and return response error
    console.error("Get card error:", error);
    res.status(500).json({
      message: "Error fetching card",
      error
    });
  }
};

// save card to card vault
exports.saveCard = async (req, res) => {
  // console.log("req.user:", req.user);
  // console.log("req.body:", req.body);
  try {
    const { scryfallId } = req.body; // scryfall card id
    const userId = toObjectId(req.user.id); // convert user ID to ObjectId


    // validate input
    if (!scryfallId) {
      return res.status(400).json({
        message: "scryfallId are required"
      });
    }

    // Check if card already saved
    const existingCard = await Models.SavedCard.findOne({
      userId,
      scryfallId
    });

    if (existingCard) {
       return res.status(200).json({ message: "Card already saved", savedCard: existingCard });
    }

    // Fetch card from Scryfall SERVICE
    const card = await scryfallService.getCardById(scryfallId);
    if (!card) {
      return res.status(404).json({ message: "Card not found on Scryfall" });
    }

    // Normalize card data
    const cardToSave = {
      userId,
      scryfallId: card.id,
      name: card.name,
      manaCost: card.mana_cost,
      cmc: card.cmc,
      typeLine: card.type_line,
      colors: card.colors || [],
      colorIdentity: card.color_identity || [],
      setId: card.set_id,
      set: card.set,
      setName: card.set_name,
      imageUrl: card.image_uris?.normal || "",
      smallImageUrl: card.image_uris?.small || "",
      purchaseUris: {
        tcgplayer: card.purchase_uris?.tcgplayer || "",
        cardmarket: card.purchase_uris?.cardmarket || "",
        cardhoarder: card.purchase_uris?.cardhoarder || ""
      }
    };

    // Save card
    const savedCard = await Models.SavedCard.create({ ...cardToSave, userId });

    // Attach to user
    await Models.User.findByIdAndUpdate(userId, {
      $addToSet: { savedCards: savedCard._id }
    });

    res.status(201).json({ message: "Card saved", savedCard });

  } catch (error) {
    // log and return response error
    console.error("Save card error:", error);
    res.status(500).json({ message: "Error saving card" });
  }
};

// delete a seved card
exports.deleteCard = async (req, res) => {
  try {
    const { scryfallId } = req.body;
    const userId = toObjectId(req.user.id); // ensure ObjectId

    // validate input
    if (!scryfallId) {
      return res.status(400).json({ message: "scryfallId is required" });
    }

    // Find the card and delete
    const deletedCard = await Models.SavedCard.findOneAndDelete({
      userId,
      scryfallId
    });

    if (!deletedCard) {
      return res.status(404).json({ message: "Card not found" });
    }

    // remove reference from user's savedCards array
    await Models.User.findByIdAndUpdate(userId, {
      $pull: { savedCards: deletedCard._id }
    });

    res.json({ message: "Card deleted successfully", deletedCard });
  } catch (error) {
    // log and return response error
    console.error("Error deleting card:", error);
    res.status(500).json({ message: "Error deleting card", error });
  }
};


// get all saved cards for a user
exports.getSavedCards = async (req, res) => {
  try {
    const userId = toObjectId(req.user.id); // from JWT

    // find all cards belonging to this user
    const cards = await Models.SavedCard.find({ userId });

    res.json(cards);
  } catch (error) {
    // log and return response error
    console.error("Error fetching saved cards:", error);
    res.status(500).json({ message: "Error fetching saved cards" });
  }
};

