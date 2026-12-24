
import React from "react";
import { Link } from "react-router-dom";
import { useCart, MAX_QUANTITY } from "../context/CartContext";

import "./ProductCard.css";

function ProductCard({ product }) {
  const {
    cart,
    addToCart,
    decreaseQuantity
  } = useCart();

  // Get current product quantity
  const cartItems = Object.entries(cart || {})
  .map(([productId, quantity]) => ({
    productId,
    quantity: Number(quantity) || 0
  }))
  .filter(item => item.quantity > 0);

  // Product image path
  const imagePath = product.image
    ? `/images/${product.image}`
    : "";

  // Add product to cart
  const handleAddToCart = () => {
    if (quantity < MAX_QUANTITY) {
      addToCart(product.id);
    }
  };

  // Increase quantity
  const handleIncrease = () => {
    if (quantity < MAX_QUANTITY) {
      addToCart(product.id);
    }
  };

  // Decrease quantity
  const handleDecrease = () => {
    if (quantity > 0) {
      decreaseQuantity(product.id);
    }
  };

  return (
    <article className="product-card">

      {/* Product Image */}
      <div className="product-image">

        {imagePath ? (
          <img
            src={imagePath}
            alt={product.name}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = "none";
              event.currentTarget.parentElement.classList.add(
                "image-missing"
              );
            }}
          />
        ) : null}

        <span className="image-fallback" aria-hidden="true">
          {product.brand || "Namsora"}
        </span>

      </div>

      {/* Product Information */}
      <div className="product-info">

        <p className="product-category">
          {product.brand ? `${product.brand} · ` : ""}
          {product.subcategory}
        </p>

        <h3>{product.name}</h3>

        {product.description && (
          <p className="product-description">
            {product.description}
          </p>
        )}

        {/* Product Price */}
        <div className="product-price">
          Price on request
        </div>

        {/* Product Availability */}
        <p className="product-status">
          {product.status || "Enquire for Availability"}
        </p>

        {/* Add to Cart / Quantity Controls */}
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
              aria-label={`Decrease ${product.name} quantity`}
            >
              −
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              onClick={handleIncrease}
              disabled={quantity >= MAX_QUANTITY}
              aria-label={`Increase ${product.name} quantity`}
            >
              +
            </button>

          </div>

        )}

        {/* Maximum Quantity Warning */}
        {quantity >= MAX_QUANTITY && (
          <p className="quantity-limit-message">
            Maximum 50 units allowed.
          </p>
        )}

        {/* Enquiry Link */}
        <Link
          className="product-enquire"
          to={`/contact?product=${encodeURIComponent(product.name)}`}
        >
          ENQUIRE ABOUT THIS PRODUCT
          <span aria-hidden="true"> ↗</span>
        </Link>

      </div>

    </article>
  );
}

export default ProductCard;
