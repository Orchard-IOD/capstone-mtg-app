const axios = require("axios");

const http = axios.create({
  baseURL: "https://api.scryfall.com",
  headers: {
    "User-Agent": "Orchard-MTG-App/1.0 (https://localhost:8080)",
    "Accept": "application/json"
  }
});

// Search cards
exports.searchScryfallCards = async (q) => {
  if (!q || !q.trim()) return [];

  try {
    const res = await http.get("/cards/search", {
      params: { q: q.trim() },
    });

    return res.data.data || [];
  } catch (err) {
    // 🔑 Scryfall returns 404/422 when no results
    if (err.response && [404, 422].includes(err.response.status)) {
      return [];
    }
    throw err;
  }
};


// Get card by Scryfall ID
exports.getCardById = async (id) => {
  const res = await http.get(`/cards/${id}`);
  return res.data;
};
