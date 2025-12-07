const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const savedCardSchema = new Schema({
  scryfallId: {
    type: String,
    required: true,
    unique: true, // ensure no duplicate card printings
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
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model("SavedCard", savedCardSchema);
