import { api } from "./client"; // ou "../api/client"

export const CartsApi = {
  list: () => api.get("/carts"),
  get: (id) => api.get(`/carts/${id}`),
  forUser: (userId) => api.get(`/carts/user/${userId}`),
};
