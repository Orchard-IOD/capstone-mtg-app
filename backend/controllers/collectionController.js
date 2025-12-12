const Models = require("../models");
const collectionValidator = require("../validators/collectionValidator");

exports.createCollection = async (req, res) => {
  try {
    const { userId, name, type, cards = [], subCollections = [] } = req.body;
    const collection = new Models.Collection({
      userId,
      name,
      type,
      cards,
      subCollections,
    });
    await collection.save();
    res.status(201).json(collection);
  } catch (err) {
    console.error("Create Collection Error:", err);
    res.status(500).json({ error: "Failed to create collection" });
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

    const collections = await Models.Collection.find({
      userId: userId,
    })
      .populate("cards")
      .populate("subCollections");

    res.json(collections);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.validateCollection = async (req, res) => {
  try {
    const collection = await Models.Collection.findById(req.params.id)
      .populate("cards")
      .populate("subCollections");

    if (!collection) {
      return res.status(404).json({ error: "Collection not found" });
    }

    const result = collectionValidator(collection);

    res.json(result);
  } catch (err) {
    console.error("Validation Error:", err);
    res.status(500).json({ error: "Validation failed" });
  }
};
