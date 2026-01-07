const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/product");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.set("json spaces", 2);

mongoose.connect("mongodb://127.0.0.1:27017/pizzaheist");

app.get("/api/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

app.listen(5000, () => {
  console.log("Backend running on 5000");
});