import api from '../config/axios';

export const orderService = {
  create: (data) => api.post('/orders', data),
  getBuyerOrders: (params) => api.get('/orders/buyer', { params }),
  getSellerOrders: (params) => api.get('/orders/seller', { params }),
  getById: (id) => api.get(`/orders/${id}`),
  cancel: (id, cancelReason) => api.patch(`/orders/${id}/cancel`, { cancelReason }),
  updateStatus: (id, data) => api.patch(`/orders/${id}/status`, data),
};
