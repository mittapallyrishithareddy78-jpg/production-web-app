import { getStorageItem, setStorageItem, showToast } from './utils.js';

export const cartState = {
  items: getStorageItem('novacart-cart', []),
};

export function getCartItems() {
  return cartState.items;
}

export function addToCart(product) {
  const existing = cartState.items.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cartState.items.push({ ...product, quantity: 1 });
  }

  persistCart();
  showToast(`${product.name} added to cart`);
  return cartState.items;
}

export function updateCartQuantity(id, quantity) {
  cartState.items = cartState.items
    .map((item) => (item.id === id ? { ...item, quantity: Math.max(0, quantity) } : item))
    .filter((item) => item.quantity > 0);
  persistCart();
}

export function removeFromCart(id) {
  cartState.items = cartState.items.filter((item) => item.id !== id);
  persistCart();
}

export function clearCart() {
  cartState.items = [];
  persistCart();
}

export function getCartCount() {
  return cartState.items.reduce((sum, item) => sum + item.quantity, 0);
}

export function getCartTotal() {
  return cartState.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function persistCart() {
  setStorageItem('novacart-cart', cartState.items);
}
