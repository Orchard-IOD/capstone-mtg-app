const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const collectionSchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },

  //   collection type - Commander, Set, Deck&Sideboard, Custom
  type: {
    type: String,
    enum: [
      "Binder",
      "Commander",
      "DeckList",
      "GeneralCollection",
      "Limited",
      "Modern",
      "SetCollection",
      "Standard",
    ],
    required: true,
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  cards: [
    {
      card: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SavedCard",
        required: true,
      },
      quantity: {
        type: Number,
        default: 1,
      },
    },
  ],
  
  commander: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "SavedCard",
    default: null,
  },

  // ?sub-collections, - sideboards ...
  subCollections: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Collection",
    },
  ],

  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Collection", collectionSchema);
