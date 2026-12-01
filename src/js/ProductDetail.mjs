import {
  getLocalStorage,
  setLocalStorage,
  productImage,
  productName,
} from "./utils.mjs";

export default class ProductDetail {
  constructor(id, dataSource) {
    this.id = id;
    this.dataSource = dataSource;
  }

  async init() {
    const status = document.querySelector("#product-status");
    const button = document.querySelector("#addToCart");
    button.disabled = true;
    try {
      if (!this.id) throw new Error("Missing product ID");
      const product = await this.dataSource.findProductById(this.id);
      if (!product) throw new Error("Product not found");
      const detail = document.querySelector(".product-detail");
      detail.querySelector("h3").textContent = product.Brand?.Name || "";
      detail.querySelector("h2").textContent = productName(product);
      const image = detail.querySelector("img");
      image.src = productImage(product, "PrimaryLarge");
      image.alt = productName(product);
      detail.querySelector(".product-card__price").textContent =
        `$${Number(product.FinalPrice).toFixed(2)}`;
      detail.querySelector(".product__color").textContent =
        product.Colors?.[0]?.ColorName || "";
      const description = new DOMParser().parseFromString(
        product.DescriptionHtml || product.Description || "",
        "text/html",
      );
      detail.querySelector(".product__description").textContent =
        description.body.textContent;
      document.title = `Sleep Outside | ${productName(product)}`;
      status.textContent = "";
      button.disabled = false;
      button.addEventListener("click", () => {
        const saved = getLocalStorage("so-cart");
        const cart = Array.isArray(saved) ? saved : saved ? [saved] : [];
        cart.push(product);
        setLocalStorage("so-cart", cart);
        status.textContent = "Added to cart.";
      });
    } catch {
      status.textContent =
        "Unable to load this product. Please return to the categories and try again.";
    }
  }
}
