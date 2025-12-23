const Models = require("../models");
const validateCollection = require("../validators/collectionValidator");

exports.createCollection = async (req, res) => {
  try {
    const { name, type } = req.body;  //values from body {}
    const userId = req.user.id; // user id from JWT

    // validate rqd feilds
    if (!name || !type || !userId) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // create new collection
    const collection = await Models.Collection.create({
      name,
      type,
      userId,
      cards: [],
    });

    res.status(201).json(collection); // res wt collection
  } catch (err) {
    // log and return error
    console.error(err);
    res.status(500).json({ message: "Error creating collection" });
  }
};

// add card to collection
exports.addCardToCollection = async (req, res) => {
  try {
    const userId = req.user.id;
    const { collectionId, cardId } = req.params;

    // validate required parameters
    if (!collectionId || !cardId) {
      return res
        .status(400)
        .json({ message: "collectionId and cardId required" });
    }

    // check if card exists
    const savedCard = await Models.SavedCard.findById(cardId);
    if (!savedCard) {
      return res.status(404).json({ message: "SavedCard not found" });
    }

    // check if collection exists
    const collection = await Models.Collection.findOne({
      _id: collectionId,
      userId,
    }).populate("cards.card"); // Populate here

    if (!collection) {
      return res.status(404).json({ message: "Collection not found" });
    }

    // prevent duplicates
    const existingCard = collection.cards.find(
      (entry) => entry.card._id.toString() === savedCard._id.toString()
    );

    if (existingCard) {
      return res.status(400).json({
        errors: [
          `Card already exists in collection.
          Cards qty updated from frontend
          Use PATCH /quantity to adjust.`,
        ],
      });
    }

    // mimic collection state for validation
    const testCollection = collection.toObject();
    testCollection.cards = [
      ...testCollection.cards,
      { card: savedCard.toObject(), quantity: 1 },
    ];

    // validate (skip Commander rules on add)
    if (collection.type !== "Commander") {
      const { errors, warnings } = await validateCollection(testCollection);

      if (errors.length) {
        return res.status(400).json({
          message: "Collection validation failed",
          errors,
          warnings,
        });
      }
    }

    // persist after validation
    collection.cards.push({ card: savedCard._id, quantity: 1 });
    await collection.save();
    await collection.populate("cards.card");

    const addedCard = collection.cards.find(
      (entry) => entry.card._id.toString() === savedCard._id.toString()
    );

    res.status(201).json({
      message: "Card added successfully",
      card: {
        name: addedCard.card.name,
        quantity: addedCard.quantity,
      },
      collection,
    });
  } catch (error) {
    console.error("Add card error:", error);
    res.status(500).json({ message: "Error adding card", error });
  }
};

// remove card from collection
exports.removeCardFromCollection = async (req, res) => {
  try {
    const userId = req.user.id;
    const { collectionId, cardId } = req.params;

    // find collection
    const collection = await Models.Collection.findOne({
      _id: collectionId,
      userId,
    });

    if (!collection) {
      return res.status(404).json({ message: "Collection not found" });
    }

    // filter out the card to remove it
    collection.cards = collection.cards.filter(
      (entry) => entry.card.toString() !== cardId
    );

    await collection.save();

    // re-populate cards after removal
    const populatedCollection = await Models.Collection.findById(
      collection._id
    ).populate("cards.card");

    // validate updated collection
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

// get all collections for user
exports.getUserCollections = async (req, res) => {
  try {
    const userId = req.user.id; // from JWT

    const collections = await Models.Collection.find({ userId })
      .populate("cards.card") //populate card details
      .populate("subCollections");

    res.json(collections);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching user collections",
      error,
    });
  }
};

// get a single collection by id
exports.getCollectionById = async (req, res) => {
  try {
    const userId = req.user.id; // from JWT
    const { id } = req.params; // collectionId

    const collection = await Models.Collection.findOne({
      _id: id,
      userId,
    })
      .populate("cards.card") //populate card details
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

// validate a collections rules
exports.validateCollection = async (req, res) => {
  try {
    const collection = await Models.Collection.findById(req.params.id).populate(
      "cards.card"
    );

    if (!collection) {
      return res.status(404).json({ message: "Collection not found" });
    }

    const errors = [];
    const warnings = [];

    // Commander specific validation
    if (collection.type.toLowerCase() === "commander") {
      // Commander must be set
      if (!collection.commander) {
        errors.push("Commander must be set before validation.");
      }

      // Find commander card
      const commanderEntry = collection.cards.find(
        (c) => c?.card?._id?.toString() === collection.commander?.toString()
      );
      const commanderCard = commanderEntry?.card;

      if (!commanderCard && collection.commander) {
        errors.push("Commander card not found in collection.");
      }
    }

    // Run shared + format rules (including validateCommanderColors if still present)
    const { errors: ruleErrors, warnings: ruleWarnings } =
      await validateCollection(collection);

    errors.push(...ruleErrors);
    warnings.push(...ruleWarnings);

    if (errors.length) {
      return res.status(400).json({
        message: "Collection validation failed",
        errors,
        warnings,
      });
    }

    return res.json({
      message: "Collection is valid",
      warnings,
    });
  } catch (error) {
    console.error("Validation error:", error);
    return res.status(500).json({
      message: "Error validating collection",
      error,
    });
  }
};

// delete a collection
exports.deleteCollection = async (req, res) => {
  try {
    const userId = req.user.id; // from JWT
    const { id } = req.params; // collectionId

    // find and delete collection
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

// Future enhancement of collections 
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

// Future enhancement of collections 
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

// update card quantity in collection
exports.updateCardQuantity = async (req, res) => {
  try {
    const userId = req.user.id; // from JWT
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
    cardInCollection.quantity = quantity;

    // populate before validating
    await collection.populate("cards.card");

    // validate before saving
    const { errors, warnings } = validateCollection(collection);

    if (errors.length) {
      return res.status(400).json({
        message: "Collection validation failed",
        errors,
        warnings,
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

// set commander for Commander collection
exports.setCommander = async (req, res) => {
  try {
    const userId = req.user.id;
    const { collectionId, cardId } = req.params;

    if (!collectionId || !cardId) {
      return res.status(400).json({
        message: "collectionId and cardId are required",
      });
    }

    // Fetch collection and enforce ownership
    const collection = await Models.Collection.findOne({
      _id: collectionId,
      userId,
    }).populate("cards.card");

    if (!collection) {
      return res.status(404).json({
        message: "Collection not found",
      });
    }

    // Must be Commander type
    if (collection.type !== "Commander") {
      return res.status(400).json({
        message: "Commander can only be set on Commander collections",
      });
    }

    // Find card in collection
    const entry = collection.cards.find(
      (e) => e.card._id.toString() === cardId
    );

    if (!entry) {
      return res.status(400).json({
        message: "Card must exist in the collection to be set as commander",
      });
    }

    const card = entry.card;

    // Commander rules
    if (
      !card.typeLine.includes("Legendary") ||
      !card.typeLine.includes("Creature")
    ) {
      return res.status(400).json({
        message: "Commander must be a legendary creature",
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
        typeLine: card.typeLine,
      },
      collectionId: collection._id,
    });
  } catch (error) {
    console.error("Set commander error:", error);
    res.status(500).json({
      message: "Error setting commander",
      error,
    });
  }
};

// unset a commander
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
