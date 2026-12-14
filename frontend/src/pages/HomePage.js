
import React, { useEffect, useMemo, useState } from "react";
import "./HomePage.css";

// ==========================================
// PRODUCT DATA
// ==========================================

const products = [
  {
    id: 1,
    name: "Van Houten Professional Signature Chocolate Blocks",
    price: 966,
    originalPrice: 1032,
    category: "Chocolate Blocks",
    image: "van-houten-signature-chocolate-blocks.webp",
    reviews: 1,
    badge: "SALE",
    description: "Premium signature chocolate blocks for baking and desserts.",
  },
  {
    id: 2,
    name: "Van Houten Professional Compound | Dark, Milk & White",
    price: 169,
    originalPrice: 210,
    category: "Compound Chocolate",
    image: "van-houten-compound-dark-milk-white.webp",
    reviews: 5,
    badge: "SALE",
    description: "Classic dark, milk and white chocolate compound.",
  },
  {
    id: 3,
    name: "Morde Chocolate Slab | Dark, Milk & White Chocolate | 500g",
    price: 408,
    category: "Chocolate Blocks",
    image: "morde-chocolate-slab.webp",
    reviews: 3,
    description: "Morde professional chocolate slabs in multiple variants.",
  },
  {
    id: 4,
    name: "Van Houten Professional Signature Dark Compound – 1kg",
    price: 449,
    category: "Compound Chocolate",
    image: "van-houten-signature-dark-compound-1kg.webp",
    reviews: 2,
    description: "Professional signature dark chocolate compound.",
  },
  {
    id: 5,
    name: "Morde Compound Bar | Milk, Dark & White Variants | 500g",
    price: 199,
    category: "Compound Chocolate",
    image: "morde-compound-bar-varieties.webp",
    reviews: 5,
    description: "Morde compound chocolate bars in three varieties.",
  },
  {
    id: 6,
    name: "Van Houten Signature Dark Compound | Semi Sweet 1kg",
    price: 520,
    originalPrice: 528,
    category: "Compound Chocolate",
    image: "van-houten-semi-sweet-dark-compound.webp",
    reviews: 1,
    badge: "SALE",
    description: "Semi-sweet dark compound for professional baking.",
  },
  {
    id: 7,
    name: "Morde Professional Flavoured Compound | 500g",
    price: 258,
    category: "Flavoured Chocolate",
    image: "morde-flavoured-compound.webp",
    reviews: 2,
    badge: "SOLD OUT",
    soldOut: true,
    description: "Multiple flavoured compound chocolate options.",
  },
  {
    id: 8,
    name: "Nutella Spread | Hazelnut with Cocoa | Pack of 1",
    price: 239,
    category: "Spreads",
    image: "nutella-hazelnut-cocoa-spread.webp",
    badge: "NEW",
    description: "Classic hazelnut spread with cocoa.",
  },
  {
    id: 9,
    name: "Mala's Fruit Crush Syrup | Beverage & Dessert Ingredient",
    price: 85,
    category: "Fruit Products",
    image: "malas-fruit-crush-syrup.webp",
    reviews: 1,
    description: "Fruit crush syrups for beverages and desserts.",
  },
  {
    id: 10,
    name: "Mala's Raspberry Fruit Filling | 50% Real Fruit",
    price: 650,
    category: "Fruit Products",
    image: "malas-raspberry-fruit-filling.webp",
    badge: "SOLD OUT",
    soldOut: true,
    description: "Raspberry fruit filling for bakery and desserts.",
  },
  {
    id: 11,
    name: "Mala's Cherry Fruit Filling | 50% Real Fruit",
    price: 500,
    category: "Fruit Products",
    image: "malas-cherry-fruit-filling.webp",
    description: "Cherry fruit filling for bakery applications.",
  },
  {
    id: 12,
    name: "Mala's Mango Fruit Filling | 50% Real Fruit",
    price: 425,
    category: "Fruit Products",
    image: "malas-mango-fruit-filling.webp",
    description: "Mango fruit filling for cakes and desserts.",
  },
  {
    id: 13,
    name: "Mala's Strawberry Fruit Filling | Ready-to-Use",
    price: 425,
    category: "Fruit Products",
    image: "malas-strawberry-fruit-filling.webp",
    description: "Strawberry filling for bakery and dessert recipes.",
  },
  {
    id: 14,
    name: "Mala's Blueberry Fruit Filling | 50% Real Fruit",
    price: 500,
    category: "Fruit Products",
    image: "malas-blueberry-fruit-filling.webp",
    description: "Blueberry fruit filling for desserts and pastries.",
  },
  {
    id: 15,
    name: "Mala's Orange Fruit Filling | 50% Real Fruit",
    price: 425,
    category: "Fruit Products",
    image: "malas-orange-fruit-filling.webp",
    reviews: 1,
    description: "Orange fruit filling for cakes and desserts.",
  },
  {
    id: 16,
    name: "Mala's Pineapple Fruit Filling | 1kg",
    price: 400,
    category: "Fruit Products",
    image: "malas-pineapple-fruit-filling.webp",
    description: "Pineapple fruit filling with 50% real fruit.",
  },
];

const categories = [
  "All Products",
  "Chocolate Blocks",
  "Compound Chocolate",
  "Flavoured Chocolate",
  "Spreads",
  "Fruit Products",
];

// ==========================================
// HERO SLIDESHOW
// ==========================================

const slides = [
  "van-houten-signature-chocolate-blocks.webp",
  "van-houten-compound-dark-milk-white.webp",
  "morde-chocolate-slab.webp",
  "van-houten-signature-dark-compound-1kg.webp",
  "morde-compound-bar-varieties.webp",
  "van-houten-semi-sweet-dark-compound.webp",
  "nutella-hazelnut-cocoa-spread.webp",
  "malas-fruit-crush-syrup.webp",
];

function HeroSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((previous) => (previous + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide(
      (previous) => (previous - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    const timer = window.setInterval(nextSlide, 4000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero-slider">
      <div className="slider-image-container">

        <img
          key={currentSlide}
          src={`/images/${slides[currentSlide]}`}
          alt={`Namsora Global collection ${currentSlide + 1}`}
          className="slider-image"
          fetchPriority="high"
        />

        <button
          type="button"
          className="slider-arrow prev"
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          &#10094;
        </button>

        <button
          type="button"
          className="slider-arrow next"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          &#10095;
        </button>

      </div>

      <div className="slider-indicators">
        {slides.map((slide, index) => (
          <button
            type="button"
            key={slide}
            className={`slider-dot ${
              currentSlide === index ? "active" : ""
            }`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={currentSlide === index ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
}

// ==========================================
// PRODUCT CARD
// ==========================================

function ProductCard({ product }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="product-card">

      <div className="product-image">

        {!imageError ? (
          <img
            src={`/images/${product.image}`}
            alt={product.name}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="image-placeholder">
            Image unavailable
          </div>
        )}

        {product.badge && (
          <span
            className={`product-tag ${
              product.soldOut ? "sold-out" : ""
            }`}
          >
            {product.badge}
          </span>
        )}

      </div>

      <div className="product-info">

        <p className="product-category">
          {product.category}
        </p>

        <h3>{product.name}</h3>

        <div className="price-row">

          {product.originalPrice && (
            <del>
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </del>
          )}

          <span className="price">
            {product.originalPrice ? "From " : ""}
            ₹{product.price.toLocaleString("en-IN")}
          </span>

        </div>

        {product.reviews !== undefined && (
          <div className="rating">
            <span aria-label="5 out of 5 stars">★★★★★</span>
            <small>
              {product.reviews}{" "}
              {product.reviews === 1 ? "review" : "reviews"}
            </small>
          </div>
        )}

        <p className="description">
          {product.description}
        </p>

        {product.soldOut ? (
          <span className="sold-out-text">
            CURRENTLY SOLD OUT
          </span>
        ) : (
          <button
            type="button"
            className="see-more"
            onClick={() =>
              window.alert("Product details page coming soon!")
            }
          >
            VIEW PRODUCT →
          </button>
        )}

      </div>
    </article>
  );
}

// ==========================================
// MAIN WEBSITE
// ==========================================

function HomePage() {
  const [category, setCategory] = useState("All Products");
  const [sort, setSort] = useState("featured");
  const [search, setSearch] = useState("");

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        category === "All Products" ||
        product.category === category;

      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [category, sort, search]);

  return (
    <div className="website">

      {/* ANNOUNCEMENT BAR */}

      <div className="announcement">
        <p>
          DISCOVER QUALITY INGREDIENTS FOR YOUR SWEETEST CREATIONS
        </p>

        <span>FOLLOW US &nbsp; 𝕏 &nbsp; ◎ &nbsp; f</span>
      </div>

      {/* NAVIGATION */}

      <nav className="navbar">

        <div className="menu">
          <span className="hamburger">☰</span>
          <small>MENU</small>
        </div>

        <a href="/" className="logo">
          <div className="logo-mark">N.</div>

          <div className="logo-text">
            <h2>NAMSORA GLOBAL</h2>
            <small>CHOCOLATES & BAKING INGREDIENTS</small>
          </div>
        </a>

        <div className="nav-icons">
          <span title="Account">♙</span>
          <span title="Shopping cart">🛒</span>
        </div>

      </nav>

      {/* HERO SLIDESHOW */}

      <HeroSlideshow />

      {/* PRODUCT CATALOGUE */}

      <main className="catalogue" id="collection">

        {/* SIDEBAR */}

        <aside className="sidebar">

          <div className="filter-group">

            <h3>CATEGORIES</h3>

            {categories.map((item) => (
              <button
                type="button"
                key={item}
                className={
                  category === item
                    ? "category-option active"
                    : "category-option"
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}

          </div>

          <div className="filter-group">

            <h3>AVAILABILITY</h3>

            <p className="sidebar-note">
              Explore our available and upcoming products.
            </p>

            <p className="availability">
              <span className="available-dot"></span>
              Products listed: {products.length}
            </p>

          </div>

        </aside>

        {/* PRODUCTS */}

        <section className="products-section">

          <div className="section-heading">

            <div>
              <p className="eyebrow">
                QUALITY INGREDIENTS, ENDLESS POSSIBILITIES
              </p>

              <h2>Our Collection</h2>
            </div>

            <span>
              {filteredProducts.length} PRODUCTS
            </span>

          </div>

          {/* SEARCH AND SORT */}

          <div className="toolbar">

            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search products"
            />

            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>

          </div>

          {/* PRODUCT GRID */}

          <div className="product-grid">

            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

          {/* EMPTY SEARCH RESULTS */}

          {filteredProducts.length === 0 && (
            <div className="empty-state">
              <h3>No products found</h3>
              <p>Try another search or category.</p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCategory("All Products");
                }}
              >
                Clear filters
              </button>
            </div>
          )}

        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">

        <div className="footer-brand">
          <h2>NAMSORA GLOBAL</h2>

          <p>
            Bringing quality chocolates and baking ingredients
            closer to you.
          </p>
        </div>

        <div className="footer-links">
          <a href="#collection">Our Collection</a>
          <a href="#collection">Products</a>
          <a href="mailto:hello@namsoraglobal.com">
            Contact Us
          </a>
        </div>

        <div className="copyright">
          © 2026 Namsora Global. All rights reserved.
        </div>

      </footer>

    </div>
  );
}

export default HomePage;
