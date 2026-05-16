import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
  items: [],
  totalAmount: 0,
  itemCount: 0,

  setCart: (cart) =>
    set({
      items: cart.items || [],
      totalAmount: cart.totalAmount || 0,
      itemCount: (cart.items || []).reduce((sum, i) => sum + i.quantity, 0),
    }),

  clearCart: () => set({ items: [], totalAmount: 0, itemCount: 0 }),

  isInCart: (productId) => get().items.some((i) => i.product?._id === productId || i.product === productId),
}));
