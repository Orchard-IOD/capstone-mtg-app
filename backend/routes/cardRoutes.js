const express = require("express");
const router = express.Router();
const {
  searchCards,
  getCardById,
  saveCard,
  getSavedCards,
} = require("../controllers/cardController");

router.get("/search", searchCards);
router.get("/:id", getCardById);
router.post("/save", saveCard);
router.get("/saved", getSavedCards);

module.exports = router;
