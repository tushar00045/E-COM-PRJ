import { addTocart } from "./cart.js";

export function renderProduct(productList) {
  const container = document.querySelector('.js-product');

  
  if (!container) {
    console.error("Element '.js-product' not found in the DOM.");
    return;
  }

  let producthtml = '';

  productList.forEach((product) => {
    

    producthtml += `
      <div class="product">
        <img src="${product.image}" alt="" class="product-Image">
        <div class="product-Details">
          <p class="name">${product.name}</p>
          <p class="price">₹${product.price}</p>
          <p class="rating">⭐${product.rating}</p>
        </div>
        <div class="cart-button">
          <button class="btn js-button" 
             data-product-id="${product._id}"
             data-product='${JSON.stringify(product)}'
             >
            Add to cart
          </button>
        </div>
      </div>
    `;
  });

  document.querySelector('.js-product').innerHTML = producthtml;

  document.querySelectorAll('.js-button').forEach((btn) => {
    btn.addEventListener('click', () => {

      const productId = btn.dataset.productId;

     
      const selectedProduct = productList.find(p => p._id === productId);

      if (selectedProduct) {
        addTocart(selectedProduct);  
      } else {
        console.error("Product not found");
      }
    });
  });
}
