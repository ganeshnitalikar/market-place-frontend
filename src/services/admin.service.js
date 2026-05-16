import api from '../config/axios';

export const adminService = {
  getAnalytics: () => api.get('/admin/analytics'),
  getUsers: (params) => api.get('/admin/users', { params }),
  toggleUserStatus: (id) => api.patch(`/admin/users/${id}/toggle-status`),
  getOrders: (params) => api.get('/admin/orders', { params }),
  getProducts: (params) => api.get('/admin/products', { params }),
  toggleProductStatus: (id) => api.patch(`/admin/products/${id}/toggle-status`),
};
