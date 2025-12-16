const express = require("express");
const router = express.Router();
const Controllers = require("../controllers");
const { protect } = require("../middleware/authMiddleware");

// collection routes - JWT
router.use(protect);

// create collection
router.post("/", Controllers.collectionController.createCollection);

// get all collections - user
router.get("/user", Controllers.collectionController.getUserCollections);

// ───────── CARD-LEVEL ROUTES  ─────────

// add card to collection (quantity forced to 1 internally)
router.post(
  "/:collectionId/add-card/:cardId",
  Controllers.collectionController.addCardToCollection
);

// update card quantity (PATCH)
router.patch(
  "/:collectionId/update-card/:cardId/quantity",
  Controllers.collectionController.updateCardQuantity
);

// remove card from collection
router.delete(
  "/:collectionId/remove-card/:cardId",
  Controllers.collectionController.removeCardFromCollection
);

// ───────── COLLECTION-LEVEL ROUTES ─────────

// validate collection
router.post("/:id/validate", Controllers.collectionController.validateCollection);

// add sub-collection
router.post(
  "/:id/sub-collections",
  Controllers.collectionController.addSubCollection
);

// remove sub-collection
router.delete(
  "/:id/sub-collections/:subId",
  Controllers.collectionController.removeSubCollection
);

// get single collection
router.get("/:id", Controllers.collectionController.getCollectionById);

// delete collection
router.delete("/:id", Controllers.collectionController.deleteCollection);

module.exports = router;
