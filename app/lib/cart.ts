// lib/cart.ts
const KEY = 'cart';

type CartItem = {
  productId: string;
  quantity: number;
};

function getCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  return JSON.parse(localStorage.getItem(KEY) || '[]');
}

function saveCart(items: CartItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

function addToCart(productId: string, qty = 1) {
  const cart = getCart();
  const existing = cart.find((i) => i.productId === productId);

  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({ productId, quantity: qty });
  }

  saveCart(cart);
}

function removeFromCart(productId: string) {
  const cart = getCart().filter((i) => i.productId !== productId);
  saveCart(cart);
}

function updateQuantity(productId: string, qty: number) {
  const cart = getCart();
  const item = cart.find((i) => i.productId === productId);
  if (item) {
    if (qty <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = qty;
      saveCart(cart);
    }
  }
}

function clearCart() {
  localStorage.removeItem(KEY);
}

export { getCart, addToCart, removeFromCart, updateQuantity, clearCart };   