const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  oldPrice: Number,
  badge: String,
  image: String,
  available: Boolean
});

module.exports = mongoose.model("Product", productSchema);