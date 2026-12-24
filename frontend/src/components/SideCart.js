
import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart, MAX_QUANTITY } from "../context/CartContext";
import "./SideCart.css";

function SideCart() {
  const {
    cartItems,
    totalQuantity,
    isCartOpen,
    closeCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart
  } = useCart();

  const navigate = useNavigate();

  // Close drawer with Escape and prevent background scrolling
  useEffect(() => {
    if (!isCartOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") closeCart();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isCartOpen, closeCart]);

  const getImage = (item) => {
    if (!item.image) return "/images/product-placeholder.png";

    return item.image.startsWith("http") ||
      item.image.startsWith("/")
      ? item.image
      : `/images/${item.image}`;
  };

  const goToCart = () => {
    closeCart();
    navigate("/cart");
  };

  if (!isCartOpen) return null;

  return (
    <div className="side-cart-overlay" onMouseDown={closeCart}>
      <aside
        className="side-cart-drawer"
        onMouseDown={(event) => event.stopPropagation()}
        aria-label="Shopping cart"
        aria-modal="true"
        role="dialog"
      >
        <div className="side-cart-header">
          <div>
            <span className="side-cart-eyebrow">
              YOUR SELECTION
            </span>

            <h2>
              Your Cart <span>({totalQuantity})</span>
            </h2>
          </div>

          <button
            className="side-cart-close"
            onClick={closeCart}
            aria-label="Close cart"
          >
            ×
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="side-cart-empty">
            <div className="empty-cart-icon">♧</div>
            <h3>Your cart is empty</h3>
            <p>
              Discover our collection of chocolates and
              baking ingredients.
            </p>

            <Link
              to="/products"
              className="side-cart-shop-button"
              onClick={closeCart}
            >
              EXPLORE PRODUCTS
            </Link>
          </div>
        ) : (
          <>
            <div className="side-cart-items">
              {cartItems.map((item) => (
                <div className="side-cart-item" key={item.id}>
                  <img
                    src={getImage(item)}
                    alt={item.name}
                    onError={(event) => {
                      event.currentTarget.src =
                        "/images/product-placeholder.png";
                    }}
                  />

                  <div className="side-cart-item-info">
                    <h3>{item.name}</h3>

                    {item.brand && (
                      <span>{item.brand}</span>
                    )}

                    <p className="side-cart-price">
                      Price on request
                    </p>

                    <div className="side-cart-quantity">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        disabled={item.quantity >= MAX_QUANTITY}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    {item.quantity >= MAX_QUANTITY && (
                      <small className="side-cart-limit">
                        Maximum quantity reached
                      </small>
                    )}

                    <button
                      className="side-cart-remove"
                      onClick={() => removeFromCart(item.id)}
                    >
                      REMOVE
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="side-cart-footer">
              <div className="side-cart-summary">
                <span>Total Items</span>
                <strong>{totalQuantity}</strong>
              </div>

              <div className="side-cart-summary">
                <span>Product Types</span>
                <strong>{cartItems.length}</strong>
              </div>

              <div className="side-cart-quote-note">
                All product prices are available on request.
                Our team will assist you with a quotation.
              </div>

              <button
                className="side-cart-view-button"
                onClick={goToCart}
              >
                VIEW FULL CART
              </button>

              <button
                className="side-cart-continue"
                onClick={closeCart}
              >
                CONTINUE SHOPPING
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default SideCart;
