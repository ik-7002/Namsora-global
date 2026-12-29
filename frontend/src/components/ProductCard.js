
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCart, MAX_QUANTITY } from "../context/CartContext";
import "./ProductCard.css";

const money = (value) => {
  if (value == null || value === "") return null;

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(Number(value));
};

function ProductCard({ product }) {
  const {
    cartItems,
    addToCart,
    increaseQuantity,
    decreaseQuantity
  } = useCart();

  // Product variants
  const variants = Array.isArray(product.variants)
    ? product.variants
    : [];

  const [selectedIndex, setSelectedIndex] = useState(0);

  const selectedVariant = variants[selectedIndex] || null;

  // Give every variant its own cart ID
  const cartId = String(
    selectedVariant
      ? `${product.id}::${selectedVariant.label}`
      : product.id
  );

  // Find the correct variant in cart
  const cartItem = useMemo(() => {
    return cartItems.find(
      (item) => String(item.cartKey ?? item.id) === cartId
    );
  }, [cartItems, cartId]);

  const quantity = cartItem?.quantity || 0;

  // Product image
  const imagePath = product.image
    ? (
        product.image.startsWith("http") ||
        product.image.startsWith("/")
      )
      ? product.image
      : `/images/${product.image}`
    : "/images/product-placeholder.png";

  // Selected variant prices
  const regularPrice =
    selectedVariant?.regularPrice ??
    product.regularPrice ??
    null;

  const salePrice =
    selectedVariant?.salePrice ??
    product.salePrice ??
    product.price ??
    null;

  const hasDiscount =
    regularPrice != null &&
    salePrice != null &&
    Number(regularPrice) > Number(salePrice);

  const discount = hasDiscount
    ? Math.round(
        (1 - Number(salePrice) / Number(regularPrice)) * 100
      )
    : 0;

  // Add selected variant to cart
  const add = () => {
    if (quantity >= MAX_QUANTITY) return;

    const cartProduct = {
      ...product,

      // Important: unique ID for each variant
      id: cartId,
      cartKey: cartId,

      name: product.name,

      brand: product.brand || "",

      image: product.image || "",

      description: product.description || "",

      selectedVariant: selectedVariant?.label || "",

      regularPrice: regularPrice,

      salePrice: salePrice,

      price: salePrice
    };

    addToCart(cartProduct, 1);
  };

  const enquiryLink =
    `/contact?product=${encodeURIComponent(product.name)}` +
    (
      selectedVariant
        ? `&variant=${encodeURIComponent(selectedVariant.label)}`
        : ""
    );

  return (
    <article className="product-card">

      {/* Product Image */}
      <Link
        className="product-image product-image-link"
        to={`/products/${product.id}${selectedVariant ? `?variant=${encodeURIComponent(selectedVariant.label)}` : ""}`}
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={imagePath}
          alt={product.name || "Product"}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/images/product-placeholder.png";
          }}
        />
      </Link>

      <div className="product-info">

        {/* Category */}
        <p className="product-category">
          {product.brand ? `${product.brand} · ` : ""}
          {product.subcategory || product.category || ""}
        </p>

        {/* Product Name */}
        <h3>
          <Link className="product-title-link" to={`/products/${product.id}${selectedVariant ? `?variant=${encodeURIComponent(selectedVariant.label)}` : ""}`}>
            {product.name}
          </Link>
        </h3>

        {/* Description */}
        {product.description && (
          <p className="product-description">
            {product.description}
          </p>
        )}

        <Link
          className="product-details-link"
          to={`/products/${product.id}${selectedVariant ? `?variant=${encodeURIComponent(selectedVariant.label)}` : ""}`}
        >
          VIEW PRODUCT DETAILS ↗
        </Link>

        {/* Variant Selector */}
        {variants.length > 0 && (
          <label className="variant-field">

            <span>Choose type / flavour</span>

            <select
              value={selectedIndex}
              onChange={(event) =>
                setSelectedIndex(Number(event.target.value))
              }
            >
              {variants.map((variant, index) => (
                <option
                  value={index}
                  key={variant.label}
                >
                  {variant.label}
                </option>
              ))}
            </select>

          </label>
        )}

        {/* Pricing */}
        <div
          className="product-price-block"
          aria-live="polite"
        >

          {hasDiscount && (
            <span className="product-regular-price">
              {money(regularPrice)}
            </span>
          )}

          {salePrice != null ? (
            <strong className="product-sale-price">
              {money(salePrice)}
            </strong>
          ) : (
            <strong className="product-sale-price">
              Price on request
            </strong>
          )}

          {hasDiscount && (
            <span className="product-discount">
              {discount}% OFF
            </span>
          )}

        </div>

        {/* Availability */}
        <p className="product-status">
          {product.status ||
            "In stock · Enquire for availability"}
        </p>

        {/* Add to Cart / Quantity */}
        {quantity === 0 ? (

          <button
            type="button"
            className="add-to-cart-button"
            onClick={add}
          >
            ADD TO CART +
          </button>

        ) : (

          <div className="product-quantity-control">

            <button
              type="button"
              onClick={() => decreaseQuantity(cartId)}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
            >
              −
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              onClick={() => increaseQuantity(cartId)}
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

        {/* Enquiry */}
        <Link
          className="product-enquire"
          to={enquiryLink}
        >
          ENQUIRE ABOUT THIS PRODUCT ↗
        </Link>

      </div>
    </article>
  );
}

export default ProductCard;
