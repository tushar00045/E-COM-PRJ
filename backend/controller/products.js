import express from "express";
import { product } from "../modal/products.js";
import mongoose from "mongoose";
import cors from 'cors';
mongoose.connect("mongodb://localhost:27017/E-commWebsite");

const app = express();
app.use(cors());
app.use(express.json());


app.post('/products', async (req, res) => {
  try {
    // Check if req.body is an array
    if (Array.isArray(req.body)) {
      const result = await product.insertMany(req.body);
      res.send('Multiple products inserted successfully.');
    } else {
      const data = new product(req.body);
      const result = await data.save();
      res.send('Single product inserted successfully.');
    }
  } catch (error) {
    console.error("Insertion error:", error);
    res.status(500).send('Error inserting product(s).');
  }
});

app.get('/products', async (req, res) => {
  const data = await product.find();
  console.log(data);
  res.send(data);
})

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
