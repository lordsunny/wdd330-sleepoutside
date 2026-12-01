const tents = require("../json/tents.json");
const { existsSync, readFileSync } = require("node:fs");
const { resolve } = require("node:path");

const pages = {
  "cedar-ridge-rimrock-2.html": "344YJ",
  "marmot-ajax-3.html": "880RR",
  "northface-alpine-3.html": "985PR",
  "northface-talus-4.html": "985RF",
};

test.each(Object.entries(pages))(
  "%s has a matching product and image",
  (page, id) => {
    const product = tents.find((item) => item.Id === id);
    expect(product).toBeDefined();
    expect(
      existsSync(resolve(__dirname, "../product_pages", product.Image)),
    ).toBe(true);
    const html = readFileSync(
      resolve(__dirname, "../product_pages", page),
      "utf8",
    );
    expect(html).toContain(`data-id="${id}"`);
  },
);
