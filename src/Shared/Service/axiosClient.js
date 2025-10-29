// src/shared/services/axiosClient.js
import axios from "axios";

export const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
  withCredentials: true,
});

axiosClient.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg = err?.response?.data?.message || err.message;
    console.error("[API ERROR]", msg);
    return Promise.reject(err);
  }
);
