const express = require("express");
const router = express.Router();
const Controllers = require("../controllers");

router.post("/create", Controllers.collectionController.createCollection);
router.post("/addCard", Controllers.collectionController.addCardToCollection);
router.get("/user/:userId", Controllers.collectionController.getUserCollections);

// universal validation route
router.post("/:id/validate", Controllers.collectionController.validateCollection);


module.exports = router;