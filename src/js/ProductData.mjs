const baseURL = import.meta.env?.VITE_SERVER_URL;

async function convertToJson(response) {
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return response.json();
}

export default class ProductData {
  constructor(serverUrl = baseURL) {
    this.baseURL = serverUrl;
  }
  async getData(category) {
    const response = await fetch(
      new URL(`products/search/${encodeURIComponent(category)}`, this.baseURL),
    );
    const data = await convertToJson(response);
    return data.Result;
  }

  async findProductById(id) {
    const response = await fetch(
      new URL(`product/${encodeURIComponent(id)}`, this.baseURL),
    );
    const data = await convertToJson(response);
    return data.Result;
  }
}
