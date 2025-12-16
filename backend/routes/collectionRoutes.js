const express = require("express");
const router = express.Router();
const Controllers = require("../controllers");
const { protect } = require("../middleware/authMiddleware");

// collection routes - JWT
router.use(protect);

// create collection
router.post("/", Controllers.collectionController.createCollection);

// get all collections - user
router.get(
  "/user",
  Controllers.collectionController.getUserCollections
);

// get single collection
router.get(
  "/:id",
  Controllers.collectionController.getCollectionById
);

// delete collection
router.delete(
  "/:id",
  Controllers.collectionController.deleteCollection
);

// add card to collection
router.post(
  "/:collectionId/add-card/:cardId",
  Controllers.collectionController.addCardToCollection
);

// Remove a card from a collection
router.delete(
  "/:collectionId/remove-card/:cardId",
  Controllers.collectionController.removeCardFromCollection
);

// add sub-collection to collection
router.post(
  "/:id/sub-collections",
  Controllers.collectionController.addSubCollection
);

// Remove sub-collection from collection
router.delete("/:id/sub-collections/:subId", Controllers.collectionController.removeSubCollection);

// validate collection
router.post("/:id/validate", Controllers.collectionController.validateCollection
);

module.exports = router;
