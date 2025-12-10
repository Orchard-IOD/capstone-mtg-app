const Models = require("../models");
const validateCollection = require("../validators/collectionValidator");

exports.createCollection = async (req, res) => {
  try {
    const { userId, name, type, cards } = req.body;

    const { valid, message } = validateCollection(type, { name, cards });
    if (!valid) return res.status(400).json({ message });

    const collection = await Models.Collection.create({ name, type, userId, cards });
    await Models.User.findByIdAndUpdate(userId, { $push: { collections: collection._id } });

    res.json(collection);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Add a saved card to a collection
exports.addCardToCollection = async (req, res) => {
  try {
    const { collectionId, cardId } = req.body;

    if (!collectionId || !cardId) {
      return res
        .status(400)
        .json({ message: "collectionId and cardId are required" });
    }

    // Add the card to the collection (avoid duplicates)
    const updatedCollection = await Models.Collection.findByIdAndUpdate(
      collectionId,
      { $addToSet: { cards: cardId } }, // $addToSet prevents duplicates
      { new: true } // return the updated document
    ).populate("cards");

    if (!updatedCollection) {
      return res.status(404).json({ message: "Collection not found" });
    }

    res.json(updatedCollection);
  } catch (error) {
    console.error("Add card to collection error", error);
    res.status(500).json({ message: "Error adding card to collection", error });
  }
};

exports.getUserCollections = async (req, res) => {
  try {
    const { userId } = req.params;

    const collections = await Models.Collection.find({ userId: userId }).populate(
      "cards"
    );

    res.json(collections);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
