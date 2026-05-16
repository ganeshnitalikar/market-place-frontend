import api from '../config/axios';

export const cartService = {
  get: () => api.get('/cart'),
  add: (productId, quantity = 1) => api.post('/cart/add', { productId, quantity }),
  update: (productId, quantity) => api.patch('/cart/update', { productId, quantity }),
  remove: (productId) => api.delete(`/cart/item/${productId}`),
  clear: () => api.delete('/cart/clear'),
};
