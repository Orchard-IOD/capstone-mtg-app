import axios from "axios";

// create a axios instance use backend API root
const API = axios.create({
  baseURL: "http://localhost:8080/api",
});

// interceptor - runs before every outgoing request
API.interceptors.request.use((config) => {
  // get JWT token
  const token = localStorage.getItem("token");
  // attach token to Authorization header
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
