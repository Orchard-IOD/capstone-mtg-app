import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/auth",
});

// Register
export const register = (data) => API.post("/register", data);

// Login
export const login = (data) => API.post("/login", data);
