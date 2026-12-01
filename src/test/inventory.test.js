const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const read = (path) => readFileSync(resolve(__dirname, "..", path), "utf8");

test.each(["tents", "backpacks", "sleeping-bags", "hammocks"])(
  "homepage links to %s",
  (category) => {
    expect(read("index.html")).toContain(
      `product_listing/index.html?category=${category}`,
    );
  },
);

test("new pages are included in Vite input", () => {
  expect(read("../vite.config.js")).toContain("src/product_listing/index.html");
  expect(read("../vite.config.js")).toContain("src/product_pages/index.html");
});
