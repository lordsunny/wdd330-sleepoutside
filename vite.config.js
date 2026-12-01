import { cpSync } from "node:fs";
import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig({
  root: "src/",
  plugins: [
    {
      name: "copy-runtime-assets",
      closeBundle() {
        for (const folder of ["json", "images"]) {
          cpSync(
            resolve(__dirname, "src", folder),
            resolve(__dirname, "dist", folder),
            { recursive: true },
          );
        }
      },
    },
  ],

  build: {
    outDir: "../dist",
    rollupOptions: {
      input: {
        main: resolve(__dirname, "src/index.html"),
        listing: resolve(__dirname, "src/product_listing/index.html"),
        detail: resolve(__dirname, "src/product_pages/index.html"),
        cart: resolve(__dirname, "src/cart/index.html"),
        checkout: resolve(__dirname, "src/checkout/index.html"),
        product1: resolve(
          __dirname,
          "src/product_pages/cedar-ridge-rimrock-2.html",
        ),
        product2: resolve(__dirname, "src/product_pages/marmot-ajax-3.html"),
        product3: resolve(
          __dirname,
          "src/product_pages/northface-alpine-3.html",
        ),
        product4: resolve(
          __dirname,
          "src/product_pages/northface-talus-4.html",
        ),
      },
    },
  },
});
