
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback
} from "react";

const CartContext = createContext(null);

export const MAX_QUANTITY = 50;
const STORAGE_KEY = "namsora-shopping-cart";

// Validate and load saved cart
function loadCart() {
  try {
    const savedCart = localStorage.getItem(STORAGE_KEY);

    if (!savedCart) return [];

    const parsedCart = JSON.parse(savedCart);

    // Current cart format must be an array
    if (!Array.isArray(parsedCart)) {
      console.warn("Old cart format detected. Resetting cart.");
      localStorage.removeItem(STORAGE_KEY);
      return [];
    }

    return parsedCart
      .filter(
        (item) =>
          item &&
          item.id !== undefined &&
          item.id !== null &&
          typeof item === "object"
      )
      .map((item) => ({
        ...item,
        quantity: Math.min(
          MAX_QUANTITY,
          Math.max(1, Number(item.quantity) || 1)
        )
      }));
  } catch (error) {
    console.error("Unable to load cart:", error);
    return [];
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(loadCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Save cart
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(cartItems)
      );
    } catch (error) {
      console.error("Unable to save cart:", error);
    }
  }, [cartItems]);

  // Add product
  const addToCart = useCallback((product, quantity = 1) => {
    if (!product || product.id === undefined || product.id === null) {
      console.error("Invalid product passed to addToCart");
      return;
    }

    const amount = Math.min(
      MAX_QUANTITY,
      Math.max(1, Number(quantity) || 1)
    );

    setCartItems((previousItems) => {
      const existing = previousItems.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previousItems.map((item) =>
          item.id === product.id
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

      return [
        ...previousItems,
        {
          ...product,
          quantity: amount
        }
      ];
    });

    setIsCartOpen(true);
  }, []);

  // Set quantity directly
  const updateQuantity = useCallback((productId, quantity) => {
    const newQuantity = Math.min(
      MAX_QUANTITY,
      Math.max(1, Number(quantity) || 1)
    );

    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  }, []);

  // Increase quantity
  const increaseQuantity = useCallback((productId) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === productId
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

  // Decrease quantity
  const decreaseQuantity = useCallback((productId) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === productId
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

  // Remove product
  const removeFromCart = useCallback((productId) => {
    setCartItems((previousItems) =>
      previousItems.filter(
        (item) => item.id !== productId
      )
    );
  }, []);

  // Clear cart
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // Cart drawer controls
  const openCart = useCallback(() => {
    setIsCartOpen(true);
  }, []);

  const closeCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  // Total quantity
  const totalQuantity = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total + Number(item.quantity || 0),
        0
      ),
    [cartItems]
  );

  // Different product types
  const totalProducts = cartItems.length;

  const value = useMemo(
    () => ({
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
    }),
    [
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
    ]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}
