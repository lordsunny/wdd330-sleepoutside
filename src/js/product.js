import ProductData from "./ProductData.mjs";
import ProductDetail from "./ProductDetail.mjs";
import { getParam } from "./utils.mjs";

const id =
  getParam("product") || document.querySelector("#addToCart")?.dataset.id;
new ProductDetail(id, new ProductData()).init();
