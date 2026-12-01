import ProductData from "./ProductData.mjs";
import ProductList from "./ProductList.mjs";
import { getParam } from "./utils.mjs";

const categories = {
  tents: "Tents",
  backpacks: "Backpacks",
  "sleeping-bags": "Sleeping Bags",
  hammocks: "Hammocks",
};
const category = getParam("category");
if (Object.hasOwn(categories, category)) {
  document.querySelector("#category-title").textContent =
    `Top Products: ${categories[category]}`;
  document.title = `Sleep Outside | ${categories[category]}`;
  new ProductList(
    category,
    new ProductData(),
    document.querySelector(".product-list"),
  ).init();
} else {
  document.querySelector("#listing-status").textContent =
    "Please choose a category from the homepage.";
}
