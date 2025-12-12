const express = require("express");
const router = express.Router();
const Models = require("../models");
const validateCollection = require("../validators/collectionValidator");

// GET /validate/:id — run validation any time (validate button)
router.get("/:id", async (req, res) => {
  try {
    const collection = await Models.Collection.findById(req.params.id).populate("cards");

    if (!collection) {
      return res.status(404).json({ error: "Collection not found" });
    }

    const result = validateCollection(collection);

    return res.json({
      collectionId: collection._id,
      type: collection.type,
      errors: result.errors,
      warnings: result.warnings
    });

  } catch (err) {
    console.error("Validation error:", err);
    res.status(500).json({ error: "Server error validating collection." });
  }
});

module.exports = router;
