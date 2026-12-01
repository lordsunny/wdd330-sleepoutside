// wrapper for querySelector...returns matching element
export function qs(selector, parent = document) {
  return parent.querySelector(selector);
}
// or a more concise version if you are into that sort of thing:
// export const qs = (selector, parent = document) => parent.querySelector(selector);

// retrieve data from localstorage
export function getLocalStorage(key) {
  return JSON.parse(localStorage.getItem(key));
}
// save data to local storage
export function setLocalStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}
// set a listener for both touchend and click
export function setClick(selector, callback) {
  qs(selector).addEventListener("touchend", (event) => {
    event.preventDefault();
    callback();
  });
  qs(selector).addEventListener("click", callback);
}

export function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

export function productImage(product, size = "PrimaryMedium") {
  const image = product.Images?.[size] || product.Image || "";
  if (!image) return `${import.meta.env.BASE_URL}images/noun_Tent_2517.svg`;
  if (image.startsWith("../images/"))
    return `${import.meta.env.BASE_URL}${image.slice(3)}`;
  return image;
}

export function escapeHtml(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        [String.fromCharCode(34)]: "&quot;",
        "'": "&#39;",
      })[char],
  );
}

export function productName(product) {
  return product.NameWithoutBrand || product.Name || "Product";
}
