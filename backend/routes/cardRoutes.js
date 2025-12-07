const express = require("express");
const router = express.Router();
const {
  searchCards,
  getCardById,
  saveCard,
  getSavedCards,
} = require("../controllers/cardController");

router.get("/search", searchCards);
router.post("/save", saveCard);
router.get("/saved", getSavedCards);
router.get("/:id", getCardById);


module.exports = router;
