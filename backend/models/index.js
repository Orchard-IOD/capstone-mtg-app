"use strict";

const { Collection } = require("mongoose");

module.exports = {
  User: require("./user"),
  SavedCard: require("./savedCard"),
  Collection: require("./collection")
};