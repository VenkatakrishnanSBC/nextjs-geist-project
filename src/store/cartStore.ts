import { create } from 'zustand';
import { CartItem, MenuItem } from '@/types';

interface CartStore {
  items: CartItem[];
  restaurantId: string | null;
  addItem: (item: MenuItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalAmount: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  restaurantId: null,

  addItem: (item: MenuItem) => {
    const { items, restaurantId } = get();

    // Check if adding from a different restaurant
    if (restaurantId && restaurantId !== item.restaurantId && items.length > 0) {
      const confirmClear = confirm(
        'Your cart contains items from another restaurant. Do you want to clear your cart?'
      );
      if (!confirmClear) return;
      set({ items: [], restaurantId: item.restaurantId });
    }

    const existingItem = items.find((i) => i.id === item.id);

    if (existingItem) {
      set({
        items: items.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        ),
      });
    } else {
      set({
        items: [...items, { ...item, quantity: 1 }],
        restaurantId: item.restaurantId,
      });
    }
  },

  removeItem: (itemId: string) => {
    const { items } = get();
    const newItems = items.filter((i) => i.id !== itemId);
    set({
      items: newItems,
      restaurantId: newItems.length === 0 ? null : get().restaurantId,
    });
  },

  updateQuantity: (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      get().removeItem(itemId);
      return;
    }

    set({
      items: get().items.map((i) =>
        i.id === itemId ? { ...i, quantity } : i
      ),
    });
  },

  clearCart: () => {
    set({ items: [], restaurantId: null });
  },

  getTotalAmount: () => {
    return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
  },

  getTotalItems: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  },
}));
