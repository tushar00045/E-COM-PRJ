import express from "express";

const app = express();

import dotenv from 'dotenv';
import { connectDB } from "./db/connect.js";
dotenv.config();

app.use(express.json());

const port = 3000;

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(port, () => {
      console.log(`Server is listing on the port ${port}...`);
    });
   
  } catch (error) {
    console.log(error.message);
   
  }
}

start();