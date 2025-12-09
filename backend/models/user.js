const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const userSchema = new Schema({
  userName: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  // access to all saved cards
  savedCards: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SavedCard",
    },
  ],

  // collections such as Commander, Sets, DeckList, Custom folders
  collections: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Collection",
    },
  ],
},
{
    timestamps: true
});

module.exports = mongoose.model("User", userSchema);
