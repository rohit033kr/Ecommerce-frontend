import api from "./axios";

// Products
export const adminFetchProducts = async (params) => {
  const { data } = await api.get("/products", { params });
  return data;
};
export const createProduct = async (payload) => {
  const { data } = await api.post("/products", payload);
  return data;
};
export const updateProduct = async (id, payload) => {
  const { data } = await api.put(`/products/${id}`, payload);
  return data;
};
export const deleteProduct = async (id) => {
  const { data } = await api.delete(`/products/${id}`);
  return data;
};
export const fetchLowStockProducts = async () => {
  const { data } = await api.get("/products/low-stock");
  return data;
};

// Categories
export const adminFetchCategories = async () => {
  const { data } = await api.get("/categories");
  return data;
};
export const createCategory = async (payload) => {
  const { data } = await api.post("/categories", payload);
  return data;
};
export const updateCategory = async (id, payload) => {
  const { data } = await api.put(`/categories/${id}`, payload);
  return data;
};
export const deleteCategory = async (id) => {
  const { data } = await api.delete(`/categories/${id}`);
  return data;
};

// Add these to the existing file

// Orders
export const adminFetchOrders = async (params) => {
  const { data } = await api.get("/orders/admin", { params });
  return data; // { orders, pagination }
};
export const updateOrderStatus = async (id, status) => {
  const { data } = await api.put(`/orders/${id}/status`, { status });
  return data;
};
export const refundOrder = async (id) => {
  const { data } = await api.post(`/orders/${id}/refund`);
  return data;
};
export const fetchAnalytics = async () => {
  const { data } = await api.get("/orders/admin/analytics");
  return data;
};