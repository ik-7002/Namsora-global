import React, { useMemo, useState } from "react";
import { Link, useParams, useSearchParams, Navigate } from "react-router-dom";
import products from "../data/products";
import productDetails from "../data/productDetails";
import { useCart, MAX_QUANTITY } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import "./ProductDetailPage.css";

const money = (value) => value == null ? null : new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", minimumFractionDigits: 2, maximumFractionDigits: 2
}).format(Number(value));

function ProductDetailPage() {
  const { productId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const product = products.find((item) => item.id === productId);
  const content = productDetails[productId] || {};
  const variants = Array.isArray(product?.variants) ? product.variants : [];
  const initialVariant = searchParams.get("variant");
  const initialIndex = Math.max(0, variants.findIndex((variant) => variant.label === initialVariant));
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const { cartItems, addToCart, increaseQuantity, decreaseQuantity } = useCart();

  const selectedVariant = variants[selectedIndex] || null;
  const variantContent = content.variantDetails?.[selectedVariant?.label] || {};
  const detailIntro = variantContent.intro || content.intro || product?.description || "Contact our team for product information and availability.";
  const features = variantContent.features || content.features || ["Selected for bakery and food-service applications", "Supplied in the manufacturer's original sealed pack"];
  const applications = variantContent.applications || content.applications || ["Bakery and dessert preparation", "Professional and home-kitchen use"];
  const storage = variantContent.storage || content.storage || ["Follow the storage and handling instructions printed on the manufacturer's pack."];

  const regularPrice = selectedVariant?.regularPrice ?? product?.regularPrice ?? null;
  const salePrice = selectedVariant?.salePrice ?? product?.salePrice ?? product?.price ?? null;
  const cartKey = selectedVariant ? `${product.id}::${selectedVariant.label}` : product?.id;
  const cartItem = useMemo(() => cartItems.find((item) => String(item.cartKey || item.id) === String(cartKey)), [cartItems, cartKey]);
  const quantity = cartItem?.quantity || 0;
  const imagePath = product?.image ? (product.image.startsWith("http") || product.image.startsWith("/") ? product.image : `/images/${product.image}`) : "/images/product-placeholder.png";
  const hasDiscount = regularPrice != null && salePrice != null && Number(regularPrice) > Number(salePrice);

  React.useEffect(() => {
    if (product) document.title = `${product.name} | Namsora Global`;
    return () => { document.title = "Namsora Global"; };
  }, [product]);

  if (!product) return <Navigate to="/products" replace />;

  const handleVariantChange = (event) => {
    const nextIndex = Number(event.target.value);
    setSelectedIndex(nextIndex);
    const nextVariant = variants[nextIndex];
    if (nextVariant) setSearchParams({ variant: nextVariant.label }, { replace: true });
    else setSearchParams({}, { replace: true });
  };

  const handleAdd = () => {
    if (quantity >= MAX_QUANTITY) return;
    addToCart({
      ...product,
      id: cartKey,
      cartKey,
      selectedVariant: selectedVariant?.label || "",
      regularPrice,
      salePrice,
      price: salePrice
    }, 1);
  };

  const relatedProducts = products.filter((item) => item.id !== product.id && item.category === product.category && item.brand === product.brand).slice(0, 3);

  return (
    <main className="product-detail-page">
      <nav className="product-detail-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span>›</span><Link to="/products">Products</Link><span>›</span><span>{product.name}</span>
      </nav>

      <section className="product-detail-layout">
        <div className="product-detail-gallery">
          <img src={imagePath} alt={product.name} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/images/product-placeholder.png"; }} />
          <p className="detail-pack-note">Manufacturer's original sealed pack</p>
        </div>

        <div className="product-detail-summary">
          <p className="product-detail-eyebrow">{product.brand || "NAMSORA GLOBAL"} · {product.subcategory || product.category}</p>
          <h1>{product.name}</h1>
          <p className="product-detail-intro">{detailIntro}</p>

          {variants.length > 0 && (
            <label className="detail-variant-field">
              <span>Choose type / flavour / size</span>
              <select value={selectedIndex} onChange={handleVariantChange}>
                {variants.map((variant, index) => <option value={index} key={variant.label}>{variant.label}</option>)}
              </select>
            </label>
          )}

          <div className="detail-price" aria-live="polite">
            {hasDiscount && <span className="detail-regular-price">{money(regularPrice)}</span>}
            {salePrice != null ? <strong>{money(salePrice)}</strong> : <strong>Price on request</strong>}
            {hasDiscount && <span className="detail-save">Save {Math.round((1 - Number(salePrice) / Number(regularPrice)) * 100)}%</span>}
          </div>
          <p className="detail-stock">{product.status || "In stock · Enquire for availability"}</p>

          {quantity === 0 ? (
            <button type="button" className="detail-add-button" onClick={handleAdd}>ADD TO CART +</button>
          ) : (
            <div className="detail-quantity-control">
              <button type="button" onClick={() => decreaseQuantity(cartKey)} disabled={quantity <= 1} aria-label="Decrease quantity">−</button>
              <span>{quantity}</span>
              <button type="button" onClick={() => increaseQuantity(cartKey)} disabled={quantity >= MAX_QUANTITY} aria-label="Increase quantity">+</button>
            </div>
          )}
          {quantity >= MAX_QUANTITY && <p className="detail-limit">Maximum 50 units allowed.</p>}
          <p className="detail-quotation-note">We do not process online payments. Orders are confirmed after quotation.</p>
          <Link className="detail-enquiry-link" to={`/contact?product=${encodeURIComponent(product.name)}${selectedVariant ? `&variant=${encodeURIComponent(selectedVariant.label)}` : ""}`}>ENQUIRE ABOUT THIS PRODUCT ↗</Link>
        </div>
      </section>

      <section className="product-description-sections">
        <div className="detail-section-heading"><p className="product-detail-eyebrow">PRODUCT INFORMATION</p><h2>Made for your creations.</h2></div>
        <div className="detail-info-grid">
          <article><h3>Key features</h3><ul>{features.map((item) => <li key={item}>{item}</li>)}</ul></article>
          <article><h3>Suggested applications</h3><ul>{applications.map((item) => <li key={item}>{item}</li>)}</ul></article>
          <article><h3>Storage & handling</h3><ul>{storage.map((item) => <li key={item}>{item}</li>)}</ul></article>
        </div>
        <p className="detail-manufacturer-note">Product information is provided as a helpful guide. Please refer to the manufacturer's original label for the definitive ingredient list, allergen declaration, nutritional information, batch details, best-before date and storage directions.</p>
      </section>

      {relatedProducts.length > 0 && (
        <section className="detail-related-products">
          <div className="detail-section-heading"><p className="product-detail-eyebrow">YOU MAY ALSO LIKE</p><h2>Related products</h2></div>
          <div className="product-grid">{relatedProducts.map((item) => <ProductCard key={item.id} product={item} />)}</div>
        </section>
      )}
    </main>
  );
}

export default ProductDetailPage;
