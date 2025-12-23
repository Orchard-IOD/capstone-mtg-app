const express = require("express");
const router = express.Router();
const Models = require("../models");
const validateCollection = require("../validators/collectionValidator");

// GET /validate/:id — run validation any time (validate button)
router.get("/:id", async (req, res) => {
  try {
    // find collection and populate cards
    const collection = await Models.Collection.findById(req.params.id).populate("cards");

    // 404 if collection does not exist
    if (!collection) {
      return res.status(404).json({ error: "Collection not found" });
    }

    // validate collection
    const result = validateCollection(collection);

    // return validation results
    return res.json({
      collectionId: collection._id,
      type: collection.type,
      errors: result.errors,
      warnings: result.warnings
    });

  } catch (err) {
    // log error and return
    console.error("Validation error:", err);
    res.status(500).json({ error: "Server error validating collection." });
  }
});

module.exports = router;
