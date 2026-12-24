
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

  const quantity = cart[product.id] || 0;

  const imagePath = product.image
    ? `/images/${product.image}`
    : "";

  const handleAddToCart = () => {
    if (quantity < MAX_QUANTITY) {
      addToCart(product.id);
    }
  };

  return (
    <article className="product-card">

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

        <div className="product-price">
          Price on request
        </div>

        <p className="product-status">
          {product.status || "Enquire for Availability"}
        </p>

        {/* Add to Cart */}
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
              onClick={() => decreaseQuantity(product.id)}
              aria-label={`Decrease ${product.name} quantity`}
            >
              −
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={quantity >= MAX_QUANTITY}
              aria-label={`Increase ${product.name} quantity`}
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
          ENQUIRE ABOUT THIS PRODUCT
          <span aria-hidden="true"> ↗</span>
        </Link>

      </div>
    </article>
  );
}

export default ProductCard;

