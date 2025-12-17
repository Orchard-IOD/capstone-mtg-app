const Models = require("../models");
const validateCollection = require("../validators/collectionValidator");

exports.createCollection = async (req, res) => {
  try {
    const userId = req.user.id; // from JWT
    const { name, type, cards = [], subCollections = [] } = req.body;

    if (!name || !type) {
      return res.status(400).json({
        message: "Missing required fields",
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
    const userId = req.user.id; // from JWT
    const { collectionId, cardId } = req.params;

    // Validate required params
    if (!collectionId || !cardId) {
      return res.status(400).json({
        message: "collectionId and cardId required",
      });
    }

    // Fetch the SavedCard
    const savedCard = await Models.SavedCard.findById(cardId);
    if (!savedCard) {
      return res.status(404).json({ message: "SavedCard not found" });
    }

    // Fetch the collection and enforce ownership
    const collection = await Models.Collection.findOne({
      _id: collectionId,
      userId,
    });
    if (!collection) {
      return res.status(404).json({ message: "Collection not found" });
    }

    // Check if the card already exists in the collection
    const existingCard = collection.cards.find(
      (entry) => entry.card.toString() === savedCard._id.toString()
    );

    if (existingCard) {
      // Do not increment quantity 
      return res.status(400).json({
        errors: [
          "Card already exists in collection. Use PATCH /quantity to adjust.",
        ],
      });
    }

    // Add new card with default quantity = 1
    collection.cards.push({ card: savedCard._id, quantity: 1 });

    // Populate collection before validation before saving
    const populatedCollection = await collection.populate("cards.card");

    // skip commander-specific rules during add-card
    const { errors, warnings } = validateCollection(populatedCollection, {
      skipCommanderValidation: true,
    });

    if (errors.length) {
      // Reject if validation fails; do NOT save
      return res.status(400).json({
        message: "Collection validation failed",
        errors,
        warnings,
      });
    }

    // Save collection only if valid
    await collection.save();

    // Respond with card name + quantity + collection info
    const addedCard = populatedCollection.cards.find(
      (entry) => entry.card._id.toString() === savedCard._id.toString()
    );

    res.json({
      message: "Card added successfully",
      card: {
        name: addedCard.card.name,
        quantity: addedCard.quantity,
      },
      collection: populatedCollection,
      warnings,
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
    const userId = req.user.id; // ✅ from JWT
    const { id } = req.params; // collectionId

    const collection = await Models.Collection.findOne({
      _id: id,
      userId,
    }).populate("cards.card");

    if (!collection) {
      return res.status(404).json({ error: "Collection not found" });
    }

    const { errors, warnings } = validateCollection(collection, {
      requireCommander: collection.type === "Commander",
    });

    if (errors.length) {
    return res.status(400).json({
      message: "Collection validation failed",
      errors,
      warnings
    });
  }

  res.json({
    message: "Collection is valid",
    warnings
  });
  } catch (error) {
    res.status(500).json({
      message: "Error validating collection",
      error,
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
      collectionId: collection._id,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting collection",
      error,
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

exports.updateCardQuantity = async (req, res) => {
  try {
    const userId = req.user.id;
    const { collectionId, cardId } = req.params;
    const { quantity } = req.body;

    // input validation
    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        message: "Quantity must be an integer >= 1",
      });
    }

    // find collection by user
    const collection = await Models.Collection.findOne({
      _id: collectionId,
      userId,
    }).populate("cards.card");

    if (!collection) {
      return res.status(404).json({
        meassage: "Collection not found",
      });
    }

    // find card in collection
    const cardInCollection = collection.cards.find(
      (card) => card.card._id.toString() === cardId
    );

    if (!cardInCollection) {
      return res.status(404).json({
        message: "Card not found in collection",
      });
    }

    // update quantity
    cardInCollection.quantity += quantity;

    // validate before saving
    const { errors, warnings } = validateCollection(collection);

    if (errors.length) {
      return res.status(400).json({
        message: "Collection validation failed",
        errors,
      });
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
        quantity: updatedCard.quantity,
      },
      warnings,
      collection,
    });
  } catch (error) {
    console.error("Update quantity error:", error);
    res.status(500).json({
      message: "Error updating quantity",
      error,
    });
  }
};

exports.setCommander = async (req, res) => {
  try {
    const userId = req.user.id;
    const { collectionId, cardId } = req.params;

    if (!collectionId || !cardId) {
      return res.status(400).json({
        message: "collectionId and cardId are required"
      });
    }

    // Fetch collection and enforce ownership
    const collection = await Models.Collection
      .findOne({ _id: collectionId, userId })
      .populate("cards.card");

    if (!collection) {
      return res.status(404).json({
        message: "Collection not found"
      });
    }

    // Must be Commander type
    if (collection.type !== "Commander") {
      return res.status(400).json({
        message: "Commander can only be set on Commander collections"
      });
    }

    // Find card in collection
    const entry = collection.cards.find(
      e => e.card._id.toString() === cardId
    );

    if (!entry) {
      return res.status(400).json({
        message: "Card must exist in the collection to be set as commander"
      });
    }

    const card = entry.card;

    // Commander rules
    if (
      !card.typeLine.includes("Legendary") ||
      !card.typeLine.includes("Creature")
    ) {
      return res.status(400).json({
        message: "Commander must be a legendary creature"
      });
    }

    // Force singleton
    entry.quantity = 1;

    // Set commander explicitly
    collection.commander = card._id;

    await collection.save();

    res.json({
      message: "Commander set successfully",
      commander: {
        id: card._id,
        name: card.name,
        typeLine: card.typeLine
      },
      collectionId: collection._id
    });
  } catch (error) {
    console.error("Set commander error:", error);
    res.status(500).json({
      message: "Error setting commander",
      error
    });
  }
};

exports.unsetCommander = async (req, res) => {
  try {
    const userId = req.user.id;
    const { collectionId } = req.params;

    // Fetch collection and enforce ownership
    const collection = await Models.Collection.findOne({
      _id: collectionId,
      userId,
    });

    if (!collection) {
      return res.status(404).json({ message: "Collection not found" });
    }

    if (collection.type !== "Commander") {
      return res.status(400).json({
        message: "Commander can only be unset on Commander collections",
      });
    }

    if (!collection.commander) {
      return res.status(400).json({
        message: "No commander is currently set",
      });
    }

    // Unset commander
    collection.commander = null;
    await collection.save();

    res.json({
      message: "Commander unset successfully",
      collectionId: collection._id,
    });
  } catch (error) {
    console.error("Unset commander error:", error);
    res.status(500).json({
      message: "Error unsetting commander",
      error,
    });
  }
};
