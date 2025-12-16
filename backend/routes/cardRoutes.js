const express = require("express");
const router = express.Router();
const Controllers = require("../controllers")
const { protect } = require("../middleware/authMiddleware");

/* ───────────── PUBLIC ROUTES ───────────── */

// Scryfall routes - external data
// ===============================

// search by card name
router.get("/sf/search", Controllers.sfCardController.searchCards);
// search by specific scryfall id
router.get("/sf/:sfCardid", Controllers.sfCardController.getScryfallCard);


/* ───────────── PROTECTED ROUTES ───────────── */

router.use(protect);

// SavedCard routes - internal mdb data
// ====================================

// search for card using ?q=card+name
router.get("/search", protect, Controllers.savedCardController.searchCards);

// save card
router.post("/save", Controllers.savedCardController.saveCard);

// delete card
router.delete("/delete", Controllers.savedCardController.deleteCard);

// get all saved cards for userId(mongodb id)
router.get("/saved", Controllers.savedCardController.getSavedCards);

// get specific card data using scryfallId
router.get("/:id", Controllers.savedCardController.getCardById);


module.exports = router;
