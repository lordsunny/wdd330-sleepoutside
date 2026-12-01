import { escapeHtml, productImage, productName } from "./utils.mjs";

export default class ProductList {
  constructor(category, dataSource, listElement) {
    this.category = category;
    this.dataSource = dataSource;
    this.listElement = listElement;
  }

  async init() {
    const status = document.querySelector("#listing-status");
    try {
      const list = await this.dataSource.getData(this.category);
      this.listElement.innerHTML = list
        .map((product) => this.template(product))
        .join("");
      status.textContent = list.length
        ? ""
        : "No products found in this category.";
    } catch {
      status.textContent =
        "Unable to load products. Please refresh to try again.";
    }
  }

  template(product) {
    return `<li class="product-card"><a href="../product_pages/index.html?product=${encodeURIComponent(product.Id)}">
      <img src="${escapeHtml(productImage(product))}" alt="${escapeHtml(productName(product))}" loading="lazy">
      <h3 class="card__brand">${escapeHtml(product.Brand?.Name)}</h3>
      <h2 class="card__name">${escapeHtml(productName(product))}</h2>
      <p class="product-card__price">$${Number(product.FinalPrice).toFixed(2)}</p>
      </a></li>`;
  }
}
