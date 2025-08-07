// import { products } from './products.js';
// import { rendercart } from './renderCart.js';

// export let cart = [];
// loadfromStorage();

// export function loadfromStorage() {
//   cart = JSON.parse(localStorage.getItem('cart')) || [];
// }

// export function addTocart(productId) {
 
//   let matchingProduct = '';
//   cart.forEach((cartItem) => {
//     if (cartItem._id === productId) {
//       matchingProduct = cartItem
//     }
//   });

//   if (matchingProduct) {
//     console.log('Product is already in cart.');
//   } else {
//     const productToAdd = products.find(product => product._id === productId);

//     if (productToAdd) {
//       cart.push({ ...productToAdd });
//       console.log(`${productToAdd.name} added to cart.`);
//     } else {
//       console.log('Product not found!');
//     }
//   }

//   console.log(cart);
//   savetostorage();
// }




// /*
// export async function addTocart(product) {
 
//   try {
//     const response = await fetch('http://localhost:3000/cart', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json'
//       },
//       body: JSON.stringify(product)
//     });
//     if (!response.ok) {
//       throw new Error('faild to addd product to cart.')
//     }

//     const result = await response.json();
//     console.log(`${result.name}added to cart in database.`);
//   } catch (error) {
//     console.log('Error addind to cart:', error);
//   }
// }
// */
// export function removefromcart(productId) {
//   const newCart = cart.filter(cartItem => cartItem._id !== productId);

  
//   cart.length = 0;
//   newCart.forEach(item => cart.push(item));

//   console.log(cart);
//   savetostorage();
// }

// export function savetostorage() {
//   localStorage.setItem('cart', JSON.stringify(cart));
// }


// /*
// export async function removefromcart(productId) {
//   try {
//     const response = await fetch(`http://localhost:3000/cart/${productId}`, {
//       method: 'DELETE',
      
//     });
//     rendercart();
//   } catch (error) {
//     console.log('faild to remove cart', error);
//   }
// }
// */

export async function addTocart(product) {
  try {
    const response = await fetch('http://localhost:4000', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(product)
    });

    const result = await response.json();
    console.log("Added to MongoDB:", result);
  } catch (error) {
    console.log("Error adding to cart:", error);
  }
}

export async function removefromcart(productId) {
  try {
    const response = await fetch(`http://localhost:4000/${productId}`, {
      method: 'DELETE'
    });
    console.log("Removed from MongoDB");
  } catch (error) {
    console.log("Error removing from cart:", error);
  }
}
