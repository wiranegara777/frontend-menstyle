'use client';

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  updateQuantity,
  clearCart
} from '@/app/lib/cart';
import { useAuth } from './auth-provider';

import { createCartItemApi, deleteCartItemApi, getCartItemsApi } from '@/app/lib/cart-items-api'
import { useSnackbar } from 'notistack';

type CartItem = {
  product_id: string;
  quantity: number;
};

type CartContextType = {
  cartItems: CartItem[];
  count: number;
  total: number
  addCartItem: (productId: string) => void;
  removeCartItem: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

const CART_KEY = 'customer_cart'

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const { customer } = useAuth()
  const { enqueueSnackbar } = useSnackbar()

  // Hydrate from localStorage on mount (avoids SSR mismatch)
  useEffect(() => {
    fetchCart()
  }, [customer]);

  const getCartStorage = () => {
    if (typeof window === 'undefined') return [];
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  }
  
  const setCartStorage = (items) => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }

  const fetchCart = async () => {
    if (customer) {
      try {
        const res = await getCartItemsApi()
        if (res.status === 200) {
          const data = await res.json()
          setCartItems(data)
        } else {
          enqueueSnackbar('Something went wrong', {
            variant: 'error'
          })
        }
      } catch (err) {
        enqueueSnackbar('Something went wrong', {
          variant: 'error'
        })
        console.log("error", err)
      }
    } else {
      setCartItems(getCartStorage())
    }
  }

  const addCartItem = async (productId: string) => {
    // addToCart(productId, qty);
    if (customer) {
      try {
        const response = await createCartItemApi({ product_id: productId }) 
        if (response.status === 201){
          const item = await response.json()
          setCartItems(prev => ([...prev, item]))

          enqueueSnackbar('Success Adding Product to Cart', {
            variant: 'success'
          })
        } else {
          enqueueSnackbar('Something went wrong', {
            variant: 'error'
          })
        }
      } catch (err) {
        console.error(err);
      } 
    } else {
      const cartItems = getCartStorage();
      const existing = cartItems.find((i) => i.productId === productId);
    
      if (existing) {
        existing.quantity += 1;
      } else {
        cartItems.push({ product_id: productId, quantity: 1 });
      }
    
      setCartStorage(cartItems)
      setCartItems(cartItems);
      
      enqueueSnackbar('Success Adding Product to Cart', {
          variant: 'success'
      })
    }
  };

  const removeCartItem = async (productId: string) => {
    // removeFromCart(productId);
    const selectedCartItem = cartItems.find((item) => item.product_id === productId)
    const newItems = cartItems.filter((i) => i.product_id !== productId)

    if (customer) {
      try {
        const res = await deleteCartItemApi(selectedCartItem.id)

        if (res.status === 200) {
          setCartItems(newItems);

          enqueueSnackbar('Success Removing Product from Cart', {
            variant: 'success'
          })
        } else {
          enqueueSnackbar('Something went wrong', {
            variant: 'error'
          })
        }
      } catch (err) {
        console.log(err)
      }
      
    } else {
      setCartStorage(newItems)
      setCartItems(newItems);
    }
    // setItems(getCart());
  };

  const updateQty = useCallback((productId: string, qty: number) => {
    updateQuantity(productId, qty);
    // setItems(getCart());
  }, []);

  const clear = useCallback(() => {
    clearCart();
    setCartItems([]);
  }, []);

  const calculateCartTotal = (items) => {
    return items.reduce((total, item) => total + item?.product?.price * item.quantity, 0)
  }

  const count = cartItems.reduce((s, i) => s + i.quantity, 0);

  const total = calculateCartTotal(cartItems)

  return (
    <CartContext.Provider value={{ cartItems, count, total, addCartItem, removeCartItem, updateQty, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}   