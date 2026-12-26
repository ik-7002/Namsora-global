
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

const CartContext = createContext(null);

export const MAX_QUANTITY = 50;
const STORAGE_KEY = "namsora-shopping-cart";

// Always use a consistent string key for cart items
const lineKey = (item) =>
  String(item.cartKey ?? item.id);

// Restore saved cart
function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return [];

    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((item) => item && item.id != null)
      .map((item) => ({
        ...item,
        cartKey: String(item.cartKey ?? item.id),
        quantity: Math.min(
          MAX_QUANTITY,
          Math.max(1, Number(item.quantity) || 1)
        )
      }));

  } catch (error) {
    console.warn("Could not restore the saved cart:", error);
    return [];
  }
}

export function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState(loadCart);

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Save cart whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(cartItems)
      );
    } catch (error) {
      console.warn("Could not save cart:", error);
    }
  }, [cartItems]);

  // ADD TO CART
  const addToCart = useCallback((product, quantity = 1) => {

    if (!product || product.id == null) return;

    const key = String(product.cartKey ?? product.id);

    const amount = Math.min(
      MAX_QUANTITY,
      Math.max(1, Number(quantity) || 1)
    );

    setCartItems((items) => {

      const existing = items.find(
        (item) => lineKey(item) === key
      );

      // Update existing product quantity
      if (existing) {
        return items.map((item) =>
          lineKey(item) === key
            ? {
                ...item,
                quantity: Math.min(
                  MAX_QUANTITY,
                  item.quantity + amount
                )
              }
            : item
        );
      }

      // Add new product
      return [
        ...items,
        {
          ...product,
          cartKey: key,
          quantity: amount
        }
      ];
    });

    setIsCartOpen(true);

  }, []);

  // UPDATE QUANTITY
  const updateQuantity = useCallback((key, quantity) => {

    const normalizedKey = String(key);

    const amount = Math.min(
      MAX_QUANTITY,
      Math.max(1, Number(quantity) || 1)
    );

    setCartItems((items) =>
      items.map((item) =>
        lineKey(item) === normalizedKey
          ? { ...item, quantity: amount }
          : item
      )
    );

  }, []);

  // INCREASE QUANTITY
  const increaseQuantity = useCallback((key) => {

    const normalizedKey = String(key);

    setCartItems((items) =>
      items.map((item) =>
        lineKey(item) === normalizedKey
          ? {
              ...item,
              quantity: Math.min(
                MAX_QUANTITY,
                item.quantity + 1
              )
            }
          : item
      )
    );

  }, []);

  // DECREASE QUANTITY
  const decreaseQuantity = useCallback((key) => {

    const normalizedKey = String(key);

    setCartItems((items) =>
      items.map((item) =>
        lineKey(item) === normalizedKey
          ? {
              ...item,
              quantity: Math.max(
                1,
                item.quantity - 1
              )
            }
          : item
      )
    );

  }, []);

  // REMOVE PRODUCT
  const removeFromCart = useCallback((key) => {

    const normalizedKey = String(key);

    setCartItems((items) =>
      items.filter(
        (item) => lineKey(item) !== normalizedKey
      )
    );

  }, []);

  // CLEAR CART
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // OPEN CART
  const openCart = useCallback(() => {
    setIsCartOpen(true);
  }, []);

  // CLOSE CART
  const closeCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  // TOTAL QUANTITY
  const totalQuantity = useMemo(() => {

    return cartItems.reduce(
      (sum, item) =>
        sum + Number(item.quantity || 0),
      0
    );

  }, [cartItems]);

  // TOTAL PRODUCT TYPES
  const totalProducts = cartItems.length;

  // CONTEXT VALUE
  const value = useMemo(() => ({

    cartItems,

    totalQuantity,

    totalProducts,

    isCartOpen,

    addToCart,

    updateQuantity,

    increaseQuantity,

    decreaseQuantity,

    removeFromCart,

    clearCart,

    openCart,

    closeCart

  }), [
    cartItems,
    totalQuantity,
    totalProducts,
    isCartOpen,
    addToCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    openCart,
    closeCart
  ]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

// CUSTOM HOOK
export function useCart() {

  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}
