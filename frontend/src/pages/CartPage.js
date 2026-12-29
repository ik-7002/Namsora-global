
import React from "react";
import { Link } from "react-router-dom";
import { useCart, MAX_QUANTITY } from "../context/CartContext";

import "./CartPage.css";

function CartPage() {
  const {
    cartItems,
    totalQuantity,
    totalProducts,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  const getImage = (item) => {
    if (!item.image || typeof item.image !== "string") {
      return "/images/product-placeholder.png";
    }

    return item.image.startsWith("http") ||
      item.image.startsWith("/")
      ? item.image
      : `/images/${item.image}`;
  };

  const createQuote = () => {
    if (!cartItems.length) return;

    const productDetails = cartItems.map((item, index) =>
      `${index + 1}. ${item.name}${item.selectedVariant ? ` — ${item.selectedVariant}` : ""}\nQuantity: ${item.quantity}\nUnit price: ${item.salePrice != null ? `₹${item.salePrice}` : "Price on request"}`
    ).join("\n\n");

    const message = `Hello Namsora Global Team,\n\nI would like to request a quotation for these products:\n\n${productDetails}\n\nTotal product types: ${totalProducts}\nTotal units: ${totalQuantity}\n\nPlease confirm availability, final pricing and delivery charges.\n\nI understand that this website does not process online payments and that the order will be confirmed after quotation.`;
    window.open(`https://wa.me/919667442237?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="cart-page">

      <section className="cart-page-heading">
        <span>YOUR SELECTION</span>

        <h1>Shopping Cart</h1>

        <p>
          Review your selected products and quantities.
        </p>
      </section>

      {cartItems.length === 0 ? (

        <div className="cart-empty-page">

          <div className="cart-empty-symbol">♧</div>

          <h2>Your shopping cart is empty</h2>

          <p>
            You haven't added any products yet.
            Explore our collection and find the right
            ingredients for your business.
          </p>

          <Link
            to="/products"
            className="cart-primary-button"
          >
            EXPLORE PRODUCTS
          </Link>

        </div>

      ) : (

        <div className="cart-layout">

          <section className="cart-products-section">

            <div className="cart-section-heading">

              <h2>Selected Products</h2>

              <button
                type="button"
                className="cart-clear-button"
                onClick={clearCart}
              >
                CLEAR CART
              </button>

            </div>

            <div className="cart-table-heading">
              <span>PRODUCT</span>
              <span>QUANTITY</span>
              <span>ACTION</span>
            </div>

            {cartItems.map((item) => (

              <article
                className="cart-product"
                key={item.cartKey || item.id}
              >

                <img
                  src={getImage(item)}
                  alt={item.name || "Product"}
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src =
                      "/images/product-placeholder.png";
                  }}
                />

                <div className="cart-product-details">

                  <span className="cart-product-brand">
                    {item.brand || "NAMSORA GLOBAL"}
                  </span>

                  <h3>{item.name}</h3>

                  {item.selectedVariant && <p className="cart-selected-variant">Selected: {item.selectedVariant}</p>}

                  {item.description && <p>{item.description}</p>}

                  <div className="cart-line-price">
                    {item.regularPrice != null && item.salePrice != null && item.regularPrice > item.salePrice && <del>₹{Number(item.regularPrice).toLocaleString("en-IN")}</del>}
                    <strong>{item.salePrice != null ? `₹${Number(item.salePrice).toLocaleString("en-IN")}` : "Price on request"}</strong>
                    <small>per unit</small>
                  </div>

                </div>

                <div className="cart-page-quantity">

                  <button
                    type="button"
                    onClick={() =>
                      decreaseQuantity(item.cartKey || item.id)
                    }
                    disabled={item.quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    type="button"
                    onClick={() =>
                      increaseQuantity(item.cartKey || item.id)
                    }
                    disabled={
                      item.quantity >= MAX_QUANTITY
                    }
                    aria-label="Increase quantity"
                  >
                    +
                  </button>

                </div>

                <button
                  type="button"
                  className="cart-product-remove"
                  onClick={() =>
                    removeFromCart(item.cartKey || item.id)
                  }
                  aria-label={`Remove ${item.name}`}
                >
                  REMOVE
                </button>

              </article>

            ))}

            <div className="cart-continue-section">

              <Link to="/products">
                ← CONTINUE SHOPPING
              </Link>

            </div>

          </section>

          <aside className="cart-summary">

            <span className="cart-summary-eyebrow">
              NAMSORA GLOBAL
            </span>

            <h2>Order Summary</h2>

            <div className="cart-summary-row">
              <span>Product Types</span>
              <strong>{totalProducts}</strong>
            </div>

            <div className="cart-summary-row">
              <span>Total Units</span>
              <strong>{totalQuantity}</strong>
            </div>

            <div className="cart-summary-divider" />

            <div className="cart-summary-total">
              <span>Order Value</span>
              <strong>{cartItems.every((item) => item.salePrice != null) ? `₹${cartItems.reduce((sum, item) => sum + item.salePrice * item.quantity, 0).toLocaleString("en-IN")}` : "Quotation required"}</strong>
            </div>

            <div className="cart-summary-note">

              <strong>Quotation information</strong>

              <p>
                Product pricing and availability will be confirmed by our sales team after receiving your enquiry.
              </p>
              <p className="cart-payment-notice">We do not process online payments. Orders are confirmed after quotation.</p>

            </div>

            <button
              type="button"
              className="cart-checkout-button"
              onClick={createQuote}
            >
              REQUEST QUOTATION ON WHATSAPP ↗
            </button>

            <p className="cart-secure-note">
              Your selected products and quantities will be sent directly to our WhatsApp business number.
            </p>

          </aside>

        </div>

      )}

    </div>
  );
}

export default CartPage;
