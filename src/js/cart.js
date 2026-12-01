import {
  getLocalStorage,
  productImage,
  productName,
  escapeHtml,
} from "./utils.mjs";

function renderCartContents() {
  const saved = getLocalStorage("so-cart");
  const cartItems = Array.isArray(saved) ? saved : saved ? [saved] : [];
  const htmlItems = cartItems.map((item) => cartItemTemplate(item));
  document.querySelector(".product-list").innerHTML =
    htmlItems.join("") || "<li>Your cart is empty.</li>";
}

function cartItemTemplate(item) {
  const newItem = `<li class="cart-card divider">
  <a href="../product_pages/index.html?product=${encodeURIComponent(item.Id)}" class="cart-card__image">
    <img
      src="${escapeHtml(productImage(item))}"
      alt="${escapeHtml(productName(item))}"
    />
  </a>
  <a href="../product_pages/index.html?product=${encodeURIComponent(item.Id)}">
    <h2 class="card__name">${escapeHtml(productName(item))}</h2>
  </a>
  <p class="cart-card__color">${escapeHtml(item.Colors?.[0]?.ColorName || "")}</p>
  <p class="cart-card__quantity">qty: 1</p>
  <p class="cart-card__price">$${Number(item.FinalPrice).toFixed(2)}</p>
</li>`;

  return newItem;
}

renderCartContents();
