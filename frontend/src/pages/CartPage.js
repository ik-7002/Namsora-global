
import React, { useEffect } from "react";
import { Link } from "react-router-dom";

import {
  useCart,
  MAX_QUANTITY
} from "../context/CartContext";

import "./CartPage.css";

function CartPage() {
  const {
    cartItems,
    totalQuantity,
    updateQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  useEffect(() => {
    document.title = "Shopping Cart | Namsora Global";
  }, []);

  const enquiryBody = cartItems
    .map(
      (item, index) =>
        `${index + 1}. ${item.name} - Quantity: ${item.quantity}`
    )
    .join("\n");

  const enquiryLink =
    `mailto:namsoraglobal@gmail.com` +
    `?subject=${encodeURIComponent("Namsora Global - Product Enquiry")}` +
    `&body=${encodeURIComponent(
      `Hello Namsora Global,\n\nI would like to enquire about the following products:\n\n${enquiryBody}\n\nPlease share the quotation and availability.\n\nThank you.`
    )}`;

  return (
    <div className="cart-page">

      <div className="cart-heading">
        <p className="eyebrow">YOUR SELECTION</p>
        <h1>Shopping Cart</h1>
        <p>
          Review your selected products and quantities.
        </p>
      </div>

      {cartItems.length === 0 ? (

        <div className="empty-cart">

          <div className="empty-cart-icon">
            🛒
          </div>

          <h2>Your cart is empty</h2>

          <p>
            You haven't added any products to your cart yet.
          </p>

          <Link
            to="/products"
            className="continue-shopping-button"
          >
            EXPLORE PRODUCTS →
          </Link>

        </div>

      ) : (

        <div className="cart-layout">

          <section className="cart-items-section">

            <div className="cart-items-heading">
              <h2>Selected Products</h2>

              <button
                type="button"
                className="clear-cart-button"
                onClick={clearCart}
              >
                CLEAR CART
              </button>
            </div>

            {cartItems.map((item) => (

              <article
                className="cart-item"
                key={item.id}
              >

                <div className="cart-item-image">
                  <img
                    src={`/images/${item.image}`}
                    alt={item.name}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </div>

                <div className="cart-item-details">

                  <p className="cart-item-brand">
                    {item.brand}
                  </p>

                  <h3>{item.name}</h3>

                  <p className="cart-item-price">
                    Price on request
                  </p>

                  <button
                    type="button"
                    className="remove-item-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    REMOVE
                  </button>

                </div>

                <div className="cart-item-quantity">

                  <span>QUANTITY</span>

                  <div className="cart-quantity-control">

                    <button
                      type="button"
                      disabled={item.quantity <= 1}
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity - 1
                        )
                      }
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <input
                      type="number"
                      min="1"
                      max={MAX_QUANTITY}
                      value={item.quantity}
                      onChange={(event) => {
                        const value = event.target.value;

                        if (value === "") return;

                        updateQuantity(
                          item.id,
                          Number(value)
                        );
                      }}
                      onBlur={(event) => {
                        if (event.target.value === "") {
                          updateQuantity(item.id, 1);
                        }
                      }}
                      aria-label={`Quantity for ${item.name}`}
                    />

                    <button
                      type="button"
                      disabled={item.quantity >= MAX_QUANTITY}
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity + 1
                        )
                      }
                      aria-label="Increase quantity"
                    >
                      +
                    </button>

                  </div>

                  {item.quantity >= MAX_QUANTITY && (
                    <small>Maximum reached</small>
                  )}

                </div>

              </article>

            ))}

          </section>

          <aside className="cart-summary">

            <h2>Cart Summary</h2>

            <div className="cart-summary-row">
              <span>Products</span>
              <strong>{cartItems.length}</strong>
            </div>

            <div className="cart-summary-row">
              <span>Total Quantity</span>
              <strong>{totalQuantity}</strong>
            </div>

            <div className="cart-summary-divider" />

            <p className="cart-summary-note">
              All product prices are available on request.
              Contact us to receive a quotation.
            </p>

            <a
              href={enquiryLink}
              className="request-quote-button"
            >
              REQUEST A QUOTE →
            </a>

            <Link
              to="/products"
              className="continue-shopping-link"
            >
              CONTINUE SHOPPING
            </Link>

          </aside>

        </div>

      )}

    </div>
  );
}

export default CartPage;
