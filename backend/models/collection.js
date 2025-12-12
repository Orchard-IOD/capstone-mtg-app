const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const collectionSchema = new Schema({
  name: { type: String, required: true },

//   collection type - Commander, Set, Deck&Sideboard, Custom
type: {
    type: String,
    enum: [
      "Commander",
      "Standard",
      "Modern",
      "Limited",
      "DeckList",
      "SetCollection",
      "GeneralCollection",
      "Binder"
    ],
    required: true
},

userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },

  cards: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SavedCard"
    }
  ],

  // ?sub-collections, - sideboards ...
  subCollections: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Collection"
    }
  ],

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Collection", collectionSchema);


