
import React from "react";

function ProductCard({ product, onAddToCart }) {
  if (!product) return null;

  const {
    id,
    name,
    image,
    price,
    originalPrice,
    description,
    rating,
    reviews,
    badge,
    variants,
    soldOut,
  } = product;

  const hasDiscount =
    originalPrice &&
    Number(originalPrice) > Number(price);

  const handleAddToCart = () => {
    if (!soldOut && onAddToCart) {
      onAddToCart(product);
    }
  };

  const formatPrice = (value) => {
    if (value === undefined || value === null) {
      return "Price unavailable";
    }

    return `₹${Number(value).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <article className="product-card">

      {/* Product Image */}
      <div className="product-card-image">

        <img
          src={
            image
              ? image.startsWith("http")
                ? image
                : `/images/${image}`
              : "/images/slide-1.webp"
          }
          alt={name || "Namsora Global product"}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/images/slide-1.webp";
          }}
        />

        {/* Product Badge */}
        {badge && (
          <span
            className={`product-badge ${badge
              .toLowerCase()
              .replace(/\s+/g, "-")}`}
          >
            {badge}
          </span>
        )}

        {soldOut && (
          <span className="product-badge sold-out">
            SOLD OUT
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="product-card-content">

        <h3 className="product-name">
          {name}
        </h3>

        {description && (
          <p className="product-description">
            {description}
          </p>
        )}

        {/* Price */}
        <div className="product-price">

          {hasDiscount && (
            <span className="original-price">
              {formatPrice(originalPrice)}
            </span>
          )}

          <span className="current-price">
            {price !== undefined
              ? formatPrice(price)
              : "Contact for price"}
          </span>

        </div>

        {/* Product Variants */}
        {variants && variants.length > 0 && (
          <div className="product-variants">

            {variants.map((variant, index) => (
              <span
                className="product-variant"
                key={variant.id || index}
                title={variant.name || "Variant"}
              >
                {variant.name}
              </span>
            ))}

          </div>
        )}

        {/* Ratings */}
        {rating !== undefined && (
          <div className="product-rating">

            <span className="rating-stars">
              {"★".repeat(
                Math.max(
                  0,
                  Math.min(5, Math.round(Number(rating)))
                )
              )}
              {"☆".repeat(
                5 -
                Math.max(
                  0,
                  Math.min(5, Math.round(Number(rating)))
                )
              )}
            </span>

            {reviews !== undefined && (
              <span className="review-count">
                {reviews} {Number(reviews) === 1
                  ? "review"
                  : "reviews"}
              </span>
            )}

          </div>
        )}

        {/* Add to Cart */}
        <button
          type="button"
          className="product-add-button"
          disabled={soldOut || !onAddToCart}
          onClick={handleAddToCart}
        >
          {soldOut
            ? "Sold Out"
            : "Add to Cart"}
        </button>

      </div>
    </article>
  );
}

export default ProductCard;
