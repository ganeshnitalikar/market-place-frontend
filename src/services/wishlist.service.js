import api from '../config/axios';

export const wishlistService = {
  get: () => api.get('/wishlist'),
  add: (productId) => api.post('/wishlist/add', { productId }),
  remove: (productId) => api.delete(`/wishlist/item/${productId}`),
};
