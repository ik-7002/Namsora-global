import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import "./HomePage.css";

// Temporarily disable FAB products.
// Change to true when you want to display them again.
const ENABLE_FAB_PRODUCTS = false;

const availableProducts = ENABLE_FAB_PRODUCTS
  ? products
  : products.filter(
      (product) =>
        product.category !== "FAB Flavours" &&
        product.brand !== "FAB"
    );

const categoryGroups = [
  {
    name: "Chocolate",
    children: ["Van Houten", "Morde", "Other Chocolate"],
  },
  {
    name: "Fruit Filling",
    children: ["Mala's Fruit Filling", "Fruit Crush"],
  },
];

function ShopPage() {
  React.useEffect(() => { document.title = "Products | Namsora Global"; }, []);
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState("All Products");
  const [subcategory, setSubcategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  const chooseCategory = (nextCategory, nextSubcategory = "All") => {
    setCategory(nextCategory);
    setSubcategory(nextSubcategory);
    setMenuOpen(false);
    window.setTimeout(() => {
      document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
    }, 40);
  };

  const filteredProducts = useMemo(() => {
  const query = search.trim().toLowerCase();

  let result = availableProducts.filter((product) => {
      const categoryMatch =
        category === "All Products" || product.category === category;
      const subcategoryMatch =
        subcategory === "All" || product.subcategory === subcategory;
      const searchMatch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.subcategory.toLowerCase().includes(query) ||
        (product.brand || "").toLowerCase().includes(query);
      return categoryMatch && subcategoryMatch && searchMatch;
    });

    if (sort === "low") {
      result = [...result].sort((a, b) => (a.salePrice ?? a.price ?? a.variants?.[0]?.salePrice ?? Infinity) - (b.salePrice ?? b.price ?? b.variants?.[0]?.salePrice ?? Infinity));
    } else if (sort === "high") {
      result = [...result].sort((a, b) => (b.salePrice ?? b.price ?? b.variants?.[0]?.salePrice ?? -Infinity) - (a.salePrice ?? a.price ?? a.variants?.[0]?.salePrice ?? -Infinity));
    }
    return result;
  }, [category, subcategory, search, sort]);

  const currentHeading =
    subcategory !== "All" ? subcategory :
    category !== "All Products" ? category : "Our Collection";

  return (
    <div className="home-page">
      <div className="shop-strip">
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="category-drawer"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="hamburger-lines" aria-hidden="true"><i /><i /><i /></span>
          <span>{menuOpen ? "CLOSE" : "MENU"}</span>
        </button>
        <p>CHOCOLATE · FRUIT FILLINGS</p>
        <Link to="/contact" className="strip-contact">ENQUIRIES ↗</Link>
      </div>

      {menuOpen && (
        <div className="menu-layer">
          <button
            type="button"
            className="menu-backdrop"
            aria-label="Close category menu"
            onClick={() => setMenuOpen(false)}
          />
          <aside className="category-drawer" id="category-drawer">
            <div className="drawer-heading">
              <div>
                <span className="eyebrow">BROWSE</span>
                <h2>Our Categories</h2>
              </div>
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu">×</button>
            </div>
            <button className="drawer-link" type="button" onClick={() => chooseCategory("All Products")}>
              All Products <span>↗</span>
            </button>
            {categoryGroups.map((group) => (
              <div className="drawer-group" key={group.name}>
                <button
                  className="drawer-link drawer-parent"
                  type="button"
                  onClick={() => chooseCategory(group.name)}
                >
                  {group.name}<span>↗</span>
                </button>
                {group.children.length > 1 && (
                  <div className="drawer-subitems">
                    {group.children.map((child) => (
                      <button
                        type="button"
                        key={child}
                        onClick={() => chooseCategory(group.name, child)}
                      >
                        {child}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="drawer-bottom">
              <p>Looking for a specific ingredient?</p>
              <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact our team ↗</Link>
            </div>
          </aside>
        </div>
      )}
        

      <main className="catalogue" id="collection">
        <aside className="catalogue-sidebar">
          <p className="eyebrow">COLLECTION</p>
          <h2>Products by category</h2>
          <button
            type="button"
            className={`category-option ${category === "All Products" ? "active" : ""}`}
            onClick={() => chooseCategory("All Products")}
          >
            All Products
          </button>
          {categoryGroups.map((group) => (
            <div className="sidebar-category" key={group.name}>
              <button
                type="button"
                className={`category-option ${category === group.name && subcategory === "All" ? "active" : ""}`}
                onClick={() => chooseCategory(group.name)}
              >
                {group.name}
              </button>
              {group.children.length > 1 && (
                <div className="sidebar-subcategories">
                  {group.children.map((child) => (
                    <button
                      type="button"
                      key={child}
                      className={subcategory === child ? "active" : ""}
                      onClick={() => chooseCategory(group.name, child)}
                    >
                      {child}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="sidebar-note">
            <span className="note-mark">N.</span>
            <p>Thoughtfully selected ingredients for your next creation.</p>
          </div>
        </aside>

        <section className="products-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">QUALITY INGREDIENTS, ENDLESS POSSIBILITIES</p>
              <h2>{currentHeading}</h2>
            </div>
            <span>{filteredProducts.length} PRODUCTS</span>
          </div>

          <div className="sealed-pack-notice" role="note">
            <span className="sealed-pack-icon">✓</span>
            <p>All products are supplied in the manufacturers' original sealed packs, with the manufacturers' own labels.</p>
          </div>

          <div className="toolbar">
            <label className="search-field">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Search products or brands..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search products or brands"
              />
            </label>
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

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No products found</h3>
              <p>Try another search or choose a different category.</p>
              <button type="button" onClick={() => {
                setSearch("");
                setCategory("All Products");
                setSubcategory("All");
              }}>
                CLEAR FILTERS
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default ShopPage;
