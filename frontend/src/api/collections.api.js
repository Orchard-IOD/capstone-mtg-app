import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/collections",
});

export const createCollection = (data, token) =>
  API.post("/", data, { headers: { Authorization: `Bearer ${token}` } });

export const getUserCollections = (token) => {
  return API.get("/user", { headers: { Authorization: `Bearer ${token}` } });
};

export const getCollectionById = (id, token) =>
  API.get(`/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

// Add card to collection
export const addCardToCollection = (collectionId, cardId, token) =>
  API.post(
    `/${collectionId}/add-card/${cardId}`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );

// Update card quantity
export const updateCardQuantity = (collectionId, cardId, quantity, token) =>
  API.patch(
    `/${collectionId}/update-card/${cardId}/quantity`,
    { quantity },
    { headers: { Authorization: `Bearer ${token}` } }
  );

// Remove card from collection
export const removeCardFromCollection = (collectionId, cardId, token) =>
  API.delete(`/${collectionId}/remove-card/${cardId}`, authHeader(token));

// Set commander
export const setCommander = (collectionId, cardId, token) =>
  API.patch(`/${collectionId}/commander/${cardId}`, {}, authHeader(token));
