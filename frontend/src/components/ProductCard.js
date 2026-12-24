
import React from "react";
import { Link } from "react-router-dom";
import {
  useCart,
  MAX_QUANTITY
} from "../context/CartContext";

import "./ProductCard.css";

function ProductCard({ product }) {
  const {
    cartItems,
    addToCart,
    increaseQuantity,
    decreaseQuantity
  } = useCart();

  // Get current product quantity from cart
  const cartItem = cartItems.find(
    (item) => item.id === product.id
  );

  const quantity = cartItem ? cartItem.quantity : 0;

  // Product image
  const imagePath = product.image
    ? product.image.startsWith("http") ||
      product.image.startsWith("/")
      ? product.image
      : `/images/${product.image}`
    : "/images/product-placeholder.png";

  // Add product
  const handleAddToCart = () => {
    if (quantity === 0) {
      addToCart(product, 1);
    }
  };

  // Increase quantity
  const handleIncrease = () => {
    if (quantity < MAX_QUANTITY) {
      increaseQuantity(product.id);
    }
  };

  // Decrease quantity
  const handleDecrease = () => {
    if (quantity > 1) {
      decreaseQuantity(product.id);
    }
  };

  return (
    <article className="product-card">

      <div className="product-image">

        <img
          src={imagePath}
          alt={product.name || "Product"}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src =
              "/images/product-placeholder.png";
          }}
        />

      </div>

      <div className="product-info">

        <p className="product-category">
          {product.brand ? `${product.brand} · ` : ""}
          {product.subcategory || product.category || ""}
        </p>

        <h3>{product.name}</h3>

        {product.description && (
          <p className="product-description">
            {product.description}
          </p>
        )}

        <div className="product-price">
          Price on request
        </div>

        <p className="product-status">
          {product.status || "Enquire for Availability"}
        </p>

        {/* Add to cart / Quantity controls */}

        {quantity === 0 ? (

          <button
            type="button"
            className="add-to-cart-button"
            onClick={handleAddToCart}
          >
            ADD TO CART +
          </button>

        ) : (

          <div className="product-quantity-control">

            <button
              type="button"
              onClick={handleDecrease}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
            >
              −
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              onClick={handleIncrease}
              disabled={quantity >= MAX_QUANTITY}
              aria-label="Increase quantity"
            >
              +
            </button>

          </div>

        )}

        {quantity >= MAX_QUANTITY && (
          <p className="quantity-limit-message">
            Maximum 50 units allowed.
          </p>
        )}

        <Link
          className="product-enquire"
          to={`/contact?product=${encodeURIComponent(product.name)}`}
        >
          ENQUIRE ABOUT THIS PRODUCT ↗
        </Link>

      </div>

    </article>
  );
}

export default ProductCard;
