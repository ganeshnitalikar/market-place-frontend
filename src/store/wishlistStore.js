import { create } from 'zustand';

export const useWishlistStore = create((set, get) => ({
  productIds: new Set(),

  setWishlist: (products) =>
    set({ productIds: new Set(products.map((p) => p._id || p)) }),

  toggle: (productId) =>
    set((state) => {
      const next = new Set(state.productIds);
      next.has(productId) ? next.delete(productId) : next.add(productId);
      return { productIds: next };
    }),

  isInWishlist: (productId) => get().productIds.has(productId),
}));
