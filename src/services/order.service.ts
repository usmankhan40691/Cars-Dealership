import api from './api';

export const orderService = {
  getOrders: () => api.get('/orders/'),
  getOrderById: (id: number) => api.get(`/orders/${id}/`),
  createOrder: (data: { shipping_address?: string; notes?: string }) => api.post('/orders/create/', data),
};
