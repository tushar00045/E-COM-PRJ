/*
import { cart, removefromcart } from './cart.js';
import { renderPaymentSummary } from './renderPayment.js';

export async function rendercart() {
  let carthtml = '';

  cart.forEach((cartItem) => {
    carthtml += `
      <div class="order-summary js-cart-item-container-${cartItem._id}">
       <img src="${cartItem.image}" alt="" class="order-Image">
       <div class="order-name">${cartItem.name}</div>
       <div class="order-price">₹${cartItem.price}</div>
       <div class="remove-cart">
        <button class="remove-from-cart js-remove" data-product-id="${cartItem._id}">
          remove
        </button>
       </div>
      </div>
    `;
  });

  if (cart.length === 0) {
    carthtml = `<div class="empty-cart">Your cart is empty.</div>`;
  }

  document.querySelector('.js-order-summary').innerHTML = carthtml;

  const buttons = document.querySelectorAll('.js-remove');
  buttons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const productId = btn.dataset.productId;
      await removefromcart(productId);

      const container = document.querySelector(
        `.js-cart-item-container-${productId}`
      );
      container.remove();

      renderPaymentSummary(cart);
    });
  });
}


window.addEventListener('DOMContentLoaded', () => {
  rendercart();
  renderPaymentSummary(cart);
});


export async function rendercart() {
  try {
    const response = await fetch("http://localhost:3000/cart");
    const cart = await response.json();

    // Generate HTML from `cart` array...
  } catch (err) {
    console.error("Failed to load cart:", err);
  }
  renderPaymentSummary(cart);
}

rendercart();
*/

import { removefromcart } from './cart.js';
import { renderPaymentSummary } from './renderPayment.js';

export async function rendercart() {
  try {
    const response = await fetch("http://localhost:4000");
    if (!response.ok) {
      throw new Error("Failed to fetch cart from server");
    }

    const cart = await response.json();

    let carthtml = '';

    cart.forEach((cartItem) => {
      carthtml += `
        <div class="order-summary js-cart-item-container-${cartItem._id}">
          <img src="${cartItem.image}" alt="" class="order-Image">
          <div class="order-name">${cartItem.name}</div>
          <div class="order-price">₹${cartItem.price}</div>
          <div class="remove-cart">
            <button class="remove-from-cart js-remove" data-product-id="${cartItem._id}">
              remove
            </button>
          </div>
        </div>
      `;
    });

    if (cart.length === 0) {
      carthtml = `<div class="empty-cart">Your cart is empty.</div>`;
    }

    document.querySelector('.js-order-summary').innerHTML = carthtml;

    document.querySelectorAll('.js-remove').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const productId = btn.dataset.productId;
        await removefromcart(productId);
        rendercart(); 
      });
    });

    renderPaymentSummary(cart);
  } catch (err) {
    console.error("Failed to load cart:", err);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  rendercart();
});
