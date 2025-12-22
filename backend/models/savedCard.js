const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const savedCardSchema = new Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  scryfallId: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  manaCost: {
    type: String,
    default: "",
  },
  cmc: {
    type: Number,
    default: 0,
  },
  typeLine: {
    type: String,
    default: "",
  },
  colors: {
    type: [String]
  },
  colorIdentity: {
    type: [String],
    default: []
  },
  setId: {
    type: String,
    required: false,
    default: "",
  },
  set: {
    type: String,
    default: ""
  },
  setName: {
    type: String,
    default: "",
  },
  imageUrl: {
    type: String,
    default: "",
  },
  smallImageUrl: {
    type: String,
    default: "",
  },
  purchaseUris: {
    tcgplayer: { type: String, default: "" },
    cardmarket: { type: String, default: "" },
    cardhoarder: { type: String, default: "" }
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

// Compound index to ensure a user cannot save the same card twice
savedCardSchema.index({ userId: 1, scryfallId: 1 }, { unique: true });

module.exports = mongoose.model("SavedCard", savedCardSchema);
