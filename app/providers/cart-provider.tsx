'use client';

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  getCart, 
  addToCart, 
  removeFromCart, 
  updateQuantity,
  clearCart
} from '@/app/lib/cart';

type CartItem = {
  productId: string;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  count: number;
  add: (productId: string, qty?: number) => void;
  remove: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  // Hydrate from localStorage on mount (avoids SSR mismatch)
  useEffect(() => {
    setItems(getCart());
  }, []);

  const add = useCallback((productId: string, qty = 1) => {
    addToCart(productId, qty);
    setItems(getCart());
  }, []);

  const remove = useCallback((productId: string) => {
    removeFromCart(productId);
    setItems(getCart());
  }, []);

  const updateQty = useCallback((productId: string, qty: number) => {
    updateQuantity(productId, qty);
    setItems(getCart());
  }, []);

  const clear = useCallback(() => {
    clearCart();
    setItems([]);
  }, []);

  const count = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, count, add, remove, updateQty, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}   