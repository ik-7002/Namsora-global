
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

import products from "../data/products";

const CartContext = createContext(null);

export const MAX_QUANTITY = 50;
const STORAGE_KEY = "namsora-shopping-cart";

// FAB products remain disabled.
const availableProducts = products.filter(
  (product) =>
    product.category !== "FAB Flavours" &&
    product.brand !== "FAB"
);

const productIds = new Set(
  availableProducts.map((product) => product.id)
);

// Load previously saved cart.
function loadCart() {
  try {
    const savedCart = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "{}"
    );

    const validCart = {};

    Object.entries(savedCart).forEach(([id, quantity]) => {
      if (
        productIds.has(id) &&
        Number.isInteger(quantity) &&
        quantity > 0
      ) {
        validCart[id] = Math.min(quantity, MAX_QUANTITY);
      }
    });

    return validCart;
  } catch {
    return {};
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart);

  // Save cart whenever it changes.
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(cart)
    );
  }, [cart]);

  // Add one unit of a product.
  const addToCart = (productId) => {
    if (!productIds.has(productId)) return;

    setCart((previousCart) => {
      const currentQuantity = previousCart[productId] || 0;

      if (currentQuantity >= MAX_QUANTITY) {
        return previousCart;
      }

      return {
        ...previousCart,
        [productId]: currentQuantity + 1
      };
    });
  };

  // Decrease quantity.
  const decreaseQuantity = (productId) => {
    setCart((previousCart) => {
      const currentQuantity = previousCart[productId] || 0;

      if (currentQuantity <= 1) {
        const updatedCart = { ...previousCart };
        delete updatedCart[productId];
        return updatedCart;
      }

      return {
        ...previousCart,
        [productId]: currentQuantity - 1
      };
    });
  };

  // Set a specific quantity between 1 and 50.
  const updateQuantity = (productId, quantity) => {
    if (!productIds.has(productId)) return;

    const safeQuantity = Math.max(
      1,
      Math.min(MAX_QUANTITY, Math.floor(Number(quantity) || 1))
    );

    setCart((previousCart) => ({
      ...previousCart,
      [productId]: safeQuantity
    }));
  };

  // Remove a product completely.
  const removeFromCart = (productId) => {
    setCart((previousCart) => {
      const updatedCart = { ...previousCart };
      delete updatedCart[productId];
      return updatedCart;
    });
  };

  // Empty the entire cart.
  const clearCart = () => {
    setCart({});
  };

  const cartItems = useMemo(() => {
    return availableProducts
      .filter((product) => cart[product.id] > 0)
      .map((product) => ({
        ...product,
        quantity: cart[product.id]
      }));
  }, [cart]);

  const totalQuantity = useMemo(() => {
    return Object.values(cart).reduce(
      (total, quantity) => total + quantity,
      0
    );
  }, [cart]);

  const value = {
    cart,
    cartItems,
    totalQuantity,
    addToCart,
    decreaseQuantity,
    updateQuantity,
    removeFromCart,
    clearCart
  };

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
