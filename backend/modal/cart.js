import mongoose from 'mongoose'

const CartSchema = new mongoose.Schema({
  name: {
    type: String,
    required:true
  },
  price: {
    type: Number,
    required:true
  },
  image: {
    type: String,
    required:true
  },
  rating: {
    type: Number,
    required:true
  }
  
});

export const cartProducts = mongoose.model('cartproducts', CartSchema);
