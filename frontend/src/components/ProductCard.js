import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const imagePath = product.image
    ? `/images/${product.image}`
    : "";

  const priceText =
    product.price !== undefined && product.price !== null
      ? `₹${Number(product.price).toLocaleString("en-IN")}`
      : "Price on request";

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
              event.currentTarget.parentElement.classList.add("image-missing");
            }}
          />
        ) : null}
        <span className="image-fallback" aria-hidden="true">
          {product.brand || "Namsora"}
        </span>
      </div>

      <div className="product-info">
        <p className="product-category">
          {product.brand ? `${product.brand} · ` : ""}{product.subcategory}
        </p>
        <h3>{product.name}</h3>
        {product.description && (
          <p className="product-description">{product.description}</p>
        )}
        <div className="product-price">{priceText}</div>
        <p className="product-status">{product.status || "Enquire for Availability"}</p>
        <Link
          className="product-enquire"
          to={`/contact?product=${encodeURIComponent(product.name)}`}
        >
          ENQUIRE ABOUT THIS PRODUCT <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
