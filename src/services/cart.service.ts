import api from './api';

export const cartService = {
  getCart: () => api.get('/cart/'),
  addToCart: (car_id: number, quantity = 1) => api.post('/cart/add/', { car_id, quantity }),
  updateCartItem: (item_id: number, quantity: number) => api.put(`/cart/update/${item_id}/`, { quantity }),
  removeFromCart: (item_id: number) => api.delete(`/cart/remove/${item_id}/`),
  clearCart: () => api.delete('/cart/clear/'),
};
