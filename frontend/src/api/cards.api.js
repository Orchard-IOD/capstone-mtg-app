import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/cards",
});

// Search cards via Scryfall (public route)
export const searchCards = (query) => API.get(`/sf/search?q=${encodeURIComponent(query)}`);

// Save card (protected route, JWT required)
export const saveCard = (card, token) => {
  return API.post(
    "/save",
    { scryfallId: card.id }, // send Scryfall ID only
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const getSavedCards = (token) =>
  API.get("/saved", {
    headers: { Authorization: `Bearer ${token}` },
  });
