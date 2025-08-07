export function renderPaymentSummary(cart) {
  let totalProductPrice = 0;

  cart.forEach((cartItem) => {
    totalProductPrice += cartItem.price * (cartItem.quantity || 1);
  });

  const totalBeforeTax = totalProductPrice;
  const tax = parseFloat((totalBeforeTax * 0.05).toFixed(2));
  const totalAfterTax = (totalBeforeTax + tax).toFixed(2);

  const paymentHtml = `
    <div class="payment-title">
      Order Summary
    </div>
    <div class="payment-row">
      <div class="payment-name">
        Items (${cart.length}):
      </div>
      <div class="payment-summary-money">
        ₹${totalProductPrice.toFixed(2)}
      </div>
    </div>
    <div class="payment-row">
      <div class="payment-name">
        Total before tax:
      </div>
      <div class="payment-summary-money">
        ₹${totalBeforeTax.toFixed(2)}
      </div>
    </div>
    <div class="payment-row">
      <div class="payment-name">
        Estimated tax (5%):
      </div>
      <div class="payment-summary-money">
        ₹${tax.toFixed(2)}
      </div>
    </div>
    <div class="payment-total-row">
      <div class="payment-total">
        Order total
      </div>
      <div class="payment-total-money">
        ₹${totalAfterTax}
      </div>
    </div>
    <div class="order-button">
      <button class="place-order-button">
        Place your order
      </button>
    </div>
  `;

  document.querySelector('.js-payment-summary').innerHTML = paymentHtml;
}


