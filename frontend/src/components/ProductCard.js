import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCart, MAX_QUANTITY } from "../context/CartContext";
import "./ProductCard.css";

const money = (value) => value == null ? null : new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

function ProductCard({ product }) {
  const { cartItems, addToCart, increaseQuantity, decreaseQuantity } = useCart();
  const variants = Array.isArray(product.variants) ? product.variants : [];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedVariant = variants[selectedIndex] || null;
  const line = useMemo(() => {
    const key = selectedVariant ? `${product.id}::${selectedVariant.label}` : product.id;
    return { key, item: cartItems.find((item) => (item.cartKey || item.id) === key) };
  }, [cartItems, product.id, selectedVariant]);
  const quantity = line.item?.quantity || 0;
  const imagePath = product.image ? (product.image.startsWith("http") || product.image.startsWith("/") ? product.image : `/images/${product.image}`) : "/images/product-placeholder.png";
  const regularPrice = selectedVariant?.regularPrice ?? product.regularPrice;
  const salePrice = selectedVariant?.salePrice ?? product.salePrice;
  const displayPrice = salePrice ?? product.price;
  const cartProduct = {
    ...product,
    id: product.id,
    cartKey: line.key,
    name: product.name,
    selectedVariant: selectedVariant?.label || "",
    regularPrice, salePrice: displayPrice,
    price: displayPrice
  };
  const add = () => { if (quantity === 0) addToCart(cartProduct, 1); };

  return (
    <article className="product-card">
      <div className="product-image"><img src={imagePath} alt={product.name || "Product"} loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/images/product-placeholder.png"; }} /></div>
      <div className="product-info">
        <p className="product-category">{product.brand ? `${product.brand} · ` : ""}{product.subcategory || product.category || ""}</p>
        <h3>{product.name}</h3>
        {product.description && <p className="product-description">{product.description}</p>}

        {variants.length > 0 && (
          <label className="variant-field">
            <span>Choose type / flavour</span>
            <select value={selectedIndex} onChange={(event) => setSelectedIndex(Number(event.target.value))}>
              {variants.map((variant, index) => <option value={index} key={variant.label}>{variant.label}</option>)}
            </select>
          </label>
        )}

        <div className="product-price-block" aria-live="polite">
          {regularPrice != null && displayPrice != null && Number(regularPrice) > Number(displayPrice) && <span className="product-regular-price">{money(regularPrice)}</span>}
          {displayPrice != null ? <strong className="product-sale-price">{money(displayPrice)}</strong> : <strong className="product-sale-price">Price on request</strong>}
          {regularPrice != null && displayPrice != null && Number(regularPrice) > Number(displayPrice) && <span className="product-discount">Save {Math.round((1 - displayPrice / regularPrice) * 100)}%</span>}
        </div>
        <p className="product-status">{product.status || "In stock · Enquire for availability"}</p>

        {quantity === 0 ? (
          <button type="button" className="add-to-cart-button" onClick={add}>ADD TO CART +</button>
        ) : (
          <div className="product-quantity-control">
            <button type="button" onClick={() => decreaseQuantity(line.key)} disabled={quantity <= 1} aria-label="Decrease quantity">−</button>
            <span>{quantity}</span>
            <button type="button" onClick={() => increaseQuantity(line.key)} disabled={quantity >= MAX_QUANTITY} aria-label="Increase quantity">+</button>
          </div>
        )}
        {quantity >= MAX_QUANTITY && <p className="quantity-limit-message">Maximum 50 units allowed.</p>}
        <Link className="product-enquire" to={`/contact?product=${encodeURIComponent(product.name)}${selectedVariant ? `&variant=${encodeURIComponent(selectedVariant.label)}` : ""}`}>ENQUIRE ABOUT THIS PRODUCT ↗</Link>
      </div>
    </article>
  );
}
export default ProductCard;
