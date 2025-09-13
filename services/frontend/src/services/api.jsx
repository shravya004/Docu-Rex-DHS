import axios from "axios";

const API_BASE = "http://127.0.0.1:8000"; // backend URL

export const api = axios.create({
  baseURL: API_BASE,
});

// Add JWT token automatically if stored
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
