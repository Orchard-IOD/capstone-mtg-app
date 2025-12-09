const express = require("express");
const router = express.Router();
const Controllers = require("../controllers")

router.get("/search", Controllers.savedCardController.searchCards);
router.post("/save", Controllers.savedCardController.saveCard);
router.get("/saved/:userId", Controllers.savedCardController.getSavedCards);
router.get("/:id", Controllers.savedCardController.getCardById);


module.exports = router;
