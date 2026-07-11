import api from "./axios";

export const fetchCart = async () => {
  const { data } = await api.get("/cart");
  return data; // { items, subtotal }
};

export const updateCartItem = async (productId, quantity) => {
  const { data } = await api.put(`/cart/${productId}`, { quantity });
  return data;
};

export const removeCartItem = async (productId) => {
  const { data } = await api.delete(`/cart/${productId}`);
  return data;
};

export const createCheckoutOrder = async () => {
  const { data } = await api.post("/checkout/create-order");
  return data; // { orderId, amount, currency, keyId }
};