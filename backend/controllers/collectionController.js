const Models = require("../models");
const validateCollection = require("../validators/collectionValidator");

exports.createCollection = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, type, cards = [], subCollections = [] } = req.body;

    if (!name || !type) {
      return res.status(400).json({ 
        message: "Missing required fields" 
      });
    }

    // Create the collection baseline
    const formattedCards = cards.map((c) => ({
      card: c.card,
      quantity: 1,
    }));

    const collection = await Models.Collection.create({
      userId,
      name,
      type,
      cards: formattedCards,
      subCollections,
    });

    // Add collection to user
    await Models.User.findByIdAndUpdate(userId, {
      $push: { collections: collection._id },
    });

    res.status(201).json({ collection });
  } catch (err) {
    res.status(500).json({
      message: "Error creating collection",
      error: err,
    });
  }
};

exports.addCardToCollection = async (req, res) => {
  try {
    const userId = req.user.id;  // from JWT
    const { collectionId, cardId } = req.params;
    

    // Validate required params
    if (!collectionId || !cardId) {
      return res.status(400).json({
        message: "collectionId and cardId required"
      });
    }

    // Fetch the SavedCard
    const savedCard = await Models.SavedCard.findById(cardId);
    if (!savedCard) {
      return res.status(404).json({ message: "SavedCard not found" });
    }

    // Fetch the collection and enforce ownership
    const collection = await Models.Collection.findOne({ _id: collectionId, userId });
    if (!collection) {
      return res.status(404).json({ message: "Collection not found" });
    }

    // Check if the card already exists in the collection
    const existingCard = collection.cards.find(
      (entry) => entry.card.toString() === savedCard._id.toString()
    );

    if (existingCard) {
      // Increment quantity by 1
      existingCard.quantity += 1;
    } else {
      // Add new card with default quantity = 1
      collection.cards.push({ card: savedCard._id, quantity: 1 });
    }

    // Populate cards for validation (before saving)
    const populatedCollection = await collection.populate("cards.card");
    const { errors, warnings } = validateCollection(populatedCollection);

    if (errors.length) {
      // Reject if validation fails; do NOT save
      return res.status(400).json({
        message: "Collection validation failed",
        errors,
        warnings
      });
    }

    // Save collection only if valid
    await collection.save();

    res.json({
      message: "Card added successfully",
      collection: populatedCollection,
      warnings
    });
  } catch (error) {
    console.error("Add card error:", error);
    res.status(500).json({ message: "Error adding card", error });
  }
};

exports.removeCardFromCollection = async (req, res) => {
  try {
    const userId = req.user.id;
    const { collectionId, cardId } = req.params;

    const collection = await Models.Collection.findOne({
      _id: collectionId,
      userId,
    });

    if (!collection) {
      return res.status(404).json({ message: "Collection not found" });
    }

    collection.cards = collection.cards.filter(
      (entry) => entry.card.toString() !== cardId
    );

    await collection.save();

    const populatedCollection = await Models.Collection.findById(
      collection._id
    ).populate("cards.card");

    const { warnings } = validateCollection(populatedCollection);

    res.json({
      message: "Card removed",
      collection: populatedCollection,
      warnings,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error removing card",
      error,
    });
  }
};

exports.getUserCollections = async (req, res) => {
  try {
    const userId = req.user.id;

    const collections = await Models.Collection.find({ userId })
      .populate("cards.card")
      .populate("subCollections");

    res.json(collections);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching user collections",
      error,
    });
  }
};

exports.getCollectionById = async (req, res) => {
  try {
    const userId = req.user.id; // from JWT
    const { id } = req.params; // collectionId

    const collection = await Models.Collection.findOne({
      _id: id,
      userId,
    })
      .populate("cards.card")
      .populate("subCollections");

    if (!collection) {
      return res.status(404).json({
        message: "Collection not found",
      });
    }

    res.json(collection);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching collection",
      error,
    });
  }
};

exports.validateCollection = async (req, res) => {
  try {
    const userId = req.user.id;  // ✅ from JWT
    const { id } = req.params;   // collectionId

    const collection = await Models.Collection.findOne({
      _id: id,
      userId
    }).populate("cards.card");

    if (!collection) {
      return res.status(404).json({ error: "Collection not found" });
    }

    const { errors, warnings } = validateCollection(collection);

    res.json({ errors, warnings });
  } catch (error) {
    res.status(500).json({
      message: "Error validating collection",
      error
    });
  }
};

exports.deleteCollection = async (req, res) => {
  try {
    const userId = req.user.id; // from JWT
    const { id } = req.params; // collectionId

    const collection = await Models.Collection.findByIdAndDelete({
      _id: id,
      userId,
    });

    if (!collection)
      return res.status(404).json({
        message: "Collection not found",
      });

    res.json({
      message: `Collection "${collection.name}" deleted`,
      collectionId: collection._id
    });
  } catch (error) {
    res.status(500).json({ 
      message: "Error deleting collection", 
      error
    });
  }
};

exports.addSubCollection = async (req, res) => {
  try {
    const { id } = req.params;
    const { subId } = req.body;

    const collection = await Models.Collection.findById(id);
    if (!collection)
      return res.status(404).json({ message: "Collection not found" });

    if (!collection.subCollections.includes(subId)) {
      collection.subCollections.push(subId);
    }

    await collection.save();

    res.json(collection);
  } catch (error) {
    res.status(500).json({ message: "Error adding sub-collection", error });
  }
};

exports.removeSubCollection = async (req, res) => {
  try {
    const { id } = req.params;
    const { subId } = req.body;

    const collection = await Models.Collection.findById(id);
    if (!collection)
      return res.status(404).json({ message: "Collection not found" });

    collection.subCollections = collection.subCollections.filter(
      (sc) => sc.toString() !== subId
    );

    await collection.save();

    res.json(collection);
  } catch (error) {
    res.status(500).json({ message: "Error removing sub-collection", error });
  }
};


exports.updateCardQuantity = async (req,res) => {
  try {
    const userId = req.user.id;
    const { collectionId, cardId } = req.params;
    const { quantity } = req.body;

    // input validation
    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        message: "Quantity must be an integer >= 1"
      });
    }

    // find collection by user
    const collection = await Models.Collection
      .findOne({_id: collectionId, userId})
      .populate("cards.card");

    if (!collection) {
      return res.status(404).json({
        meassage: "Collection not found"
      });
    }

    // find card in collection
    const cardInCollection = collection.cards.find(
      (card) => card.card._id.toString() === cardId
    );

    if(!cardInCollection) {
      return res.status(404).json({
        message: "Card not found in collection"
      });
    }

    // update quantity
    cardInCollection.quantity += quantity;

    // validate before saving
    const { errors, warnings } = validateCollection(collection);

    if (errors.length) {
      return res.status(400).json({
        message: "Collection validation failed",
        errors
      })
    }

    // save if valid
    await collection.save();

    const updatedCard = collection.cards.find(
  (entry) => entry.card._id.toString() === cardId
);

res.json({
  message: "Quantity updated",
  card: {
    id: updatedCard.card._id,
    name: updatedCard.card.name,
    quantity: updatedCard.quantity
  },
    warnings,
    collection
  });

  }catch (error) {
    console.error("Update quantity error:", error);
    res.status(500).json({
      message: "Error updating quantity",
      error
    });
  }
}