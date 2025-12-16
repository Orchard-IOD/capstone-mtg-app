const axios = require("axios");

const http = axios.create({
  baseURL: "https://api.scryfall.com",
  headers: {
    "User-Agent": "Orchard-MTG-App/1.0 (https://localhost:8080)",
    "Accept": "application/json"
  }
});

// Search cards
exports.searchCards = async (q) => {
  if (!q || q.trim() === "") {
    throw new Error("Query is required");
  }

  const res = await http.get(`/cards/search`, {
    params: { q: q.trim() }
  });

  return res.data.data;
};

// Get card by Scryfall ID
exports.getCardById = async (id) => {
  const res = await http.get(`/cards/${id}`);
  return res.data;
};
