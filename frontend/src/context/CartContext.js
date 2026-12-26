import React, {
  createContext, useCallback, useContext, useEffect, useMemo, useState
} from "react";

const CartContext = createContext(null);
export const MAX_QUANTITY = 50;
const STORAGE_KEY = "namsora-shopping-cart";

const lineKey = (item) => item.cartKey || item.id;

function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && item.id != null).map((item) => ({
      ...item, cartKey: item.cartKey || item.id,
      quantity: Math.min(MAX_QUANTITY, Math.max(1, Number(item.quantity) || 1))
    }));
  } catch (error) {
    console.warn("Could not restore the saved cart:", error);
    return [];
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(loadCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems)); }
    catch (error) { console.warn("Could not save cart:", error); }
  }, [cartItems]);

  const addToCart = useCallback((product, quantity = 1) => {
    if (!product || product.id == null) return;
    const key = product.cartKey || product.id;
    const amount = Math.min(MAX_QUANTITY, Math.max(1, Number(quantity) || 1));
    setCartItems((items) => {
      const existing = items.find((item) => lineKey(item) === key);
      if (existing) return items.map((item) => lineKey(item) === key
        ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + amount) } : item);
      return [...items, { ...product, cartKey: key, quantity: amount }];
    });
    setIsCartOpen(true);
  }, []);

  const updateQuantity = useCallback((key, quantity) => {
    const amount = Math.min(MAX_QUANTITY, Math.max(1, Number(quantity) || 1));
    setCartItems((items) => items.map((item) => lineKey(item) === key ? { ...item, quantity: amount } : item));
  }, []);
  const increaseQuantity = useCallback((key) => {
    setCartItems((items) => items.map((item) => lineKey(item) === key
      ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + 1) } : item));
  }, []);
  const decreaseQuantity = useCallback((key) => {
    setCartItems((items) => items.map((item) => lineKey(item) === key
      ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item));
  }, []);
  const removeFromCart = useCallback((key) => {
    setCartItems((items) => items.filter((item) => lineKey(item) !== key));
  }, []);
  const clearCart = useCallback(() => setCartItems([]), []);
  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const totalQuantity = useMemo(() => cartItems.reduce((sum, item) => sum + Number(item.quantity || 0), 0), [cartItems]);
  const totalProducts = cartItems.length;
  const value = useMemo(() => ({
    cartItems, totalQuantity, totalProducts, isCartOpen, addToCart, updateQuantity,
    increaseQuantity, decreaseQuantity, removeFromCart, clearCart, openCart, closeCart
  }), [cartItems, totalQuantity, totalProducts, isCartOpen, addToCart, updateQuantity, increaseQuantity, decreaseQuantity, removeFromCart, clearCart, openCart, closeCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
