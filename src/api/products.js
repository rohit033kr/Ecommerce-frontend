import api from "./axios";

export const fetchProducts = async (params) => {
  const { data } = await api.get("/products", { params });
  return data; // { products, pagination }
};

export const fetchProductBySlug = async (slug) => {
  const { data } = await api.get(`/products/${slug}`);
  return data;
};

export const fetchCategories = async () => {
  const { data } = await api.get("/categories");
  return data;
};

export const submitReview = async (productId, review) => {
  const { data } = await api.post(`/products/${productId}/reviews`, review);
  return data;
};