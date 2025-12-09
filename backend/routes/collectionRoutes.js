const express = require("express");
const router = express.Router();
const Controllers = require("../controllers");

router.post("/create", Controllers.collectionController.createCollection);
router.post("/add-card", Controllers.collectionController.addCardToCollection);
router.get("/user/:userId", Controllers.collectionController.getUserCollections);

module.exports = router;