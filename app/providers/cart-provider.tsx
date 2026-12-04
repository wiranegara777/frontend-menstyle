'use client';

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useAuth } from './auth-provider';

import { createCartItemApi, deleteCartItemApi, getCartItemsApi, updateCartItemQuantityApi } from '@/app/lib/cart-items-api'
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
    if (customer) { 
      fetchCart() 
    } else {
      setCartItems(getCartStorage())
    } 
  }, [customer]);

  const getCartStorage = () => {
    if (typeof window === 'undefined') return [];
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  }
  
  const setCartStorage = (items) => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }

  // when customer loggedIn, we check from localStorage if any new CartItem available
  // add the new cartItem after creating it into database
  const mergeApiWithStorageData = async (itemsApiData) => {
    const localItems = getCartStorage()
    // 1. Check if localStorage storing any cartItems from guest session
    if (localItems.length > 0) {
      const addedItems = []
      for (const item of localItems ) {
        // 2. Check if item from local storage is exist in cart items from API response
        const searchItem = itemsApiData.find(i => i.product_id === item.product_id)

        // 3. Call create cart item API if not found
        if (!searchItem) { 
          const response = await createCartItemApi({ product_id: item.product_id }) 
          const addItem = await response.json()
          addedItems.push(addItem)
        }
      }
      setCartItems([...itemsApiData, ...addedItems])
    } else {
      // if theres no items from localStorage, just set the items from API response
      return setCartItems(itemsApiData)
    }
  }

  const fetchCart = async () => {
    try {
      const res = await getCartItemsApi()
      if (res.status === 200) {
        const data = await res.json()

        mergeApiWithStorageData(data)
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
  }

  const addCartItem = async (product: object) => {
    if (customer) {
      try {
        const response = await createCartItemApi({ product_id: product.id }) 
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
      const items = getCartStorage();
      
      items.push({ 
        product_id: product.id, 
        quantity: 1, 
        product: product 
      });
      
      setCartStorage(items)
      setCartItems(items);
      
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


  const updateQty = async (productId: string, qty: number) => {
    if (customer) {
      const selectedCartItem = cartItems.find((item) => item.product_id === productId)
      const itemId = selectedCartItem?.id

      try {
        const res = await updateCartItemQuantityApi({ quantity: qty }, itemId)

        if (res.status === 200) {
          setCartItems(prevItems => 
            prevItems.map(item => 
              item.id === itemId ? { ...item, quantity: qty } : item
            )
          )

          enqueueSnackbar('Success Updating Cart Item Qty', {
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
      const items = getCartStorage();
      const item = items.find((i) => i.product_id === productId);
      if (item) {
        item.quantity = qty;
        setCartStorage(items);
        setCartItems(items)
      }
    }
  }

  const clear = useCallback(() => {
    // clearCart();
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