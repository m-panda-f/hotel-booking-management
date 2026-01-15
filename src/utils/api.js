import axios from "axios";

const api = axios.create({
  baseURL: "https://panda-stay-backend.onrender.com/", // Centralized base URL
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
