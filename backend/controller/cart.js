
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import { cartProducts } from "../modal/cart.js";

mongoose.connect("mongodb://localhost:27017/E-commWebsite");

const app = express();
app.use(cors());
app.use(express.json());


const allProducts = [
  {
    _id: "1",
    name: "Wireless Mouse",
    price: 999,
    image: "/Image/c-d-x-PDX_a_82obo-unsplash.jpg",
    rating: 4.3
  },
  {
    _id: "2",
    name: "Gaming Keyboard",
    price: 2999,
    image: "/Image/devin-avery-bMH8ub9z1_U-unsplash.jpg",
    rating: 4.7
  }
];


app.get("/products", (req, res) => {
  res.send(allProducts);
});



//Get All Products
app.get("", async (req, res) => {
  const items = await cartProducts.find();
  res.send(items);
});

// POST: Add product to cart
app.post("", async (req, res) => {
  try {
    const product = new cartProducts(req.body);
    const result = await product.save();
    res.send(result);
  } catch (err) {
    res.status(500).send("Failed to add product.");
  }
});

// DELETE: Remove product from cart by ID
app.delete("/:_id", async (req, res) => {
  try {
    const result = await cartProducts.findByIdAndDelete(req.params._id);
    res.send(result);
  } catch (err) {
    res.status(500).send("Failed to delete product.");
  }
});

const port = 4000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
