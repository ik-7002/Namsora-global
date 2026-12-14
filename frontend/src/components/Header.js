
import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <>
      <div className="announcement">
        CHOCOLATES • BAKING INGREDIENTS • WHOLESALE SUPPLIES
      </div>

      <header className="site-header">
        <Link to="/" className="site-brand">
          <span>NAMSORA GLOBAL</span>
          <small>CHOCOLATES & BAKING INGREDIENTS</small>
        </Link>

        <nav className="site-navigation">
          <Link to="/">HOME</Link>
          <Link to="/products">SHOP</Link>
          <Link to="/about">ABOUT US</Link>
          <Link to="/contact">CONTACT</Link>
        </nav>
      </header>
    </>
  );
}

export default Header;
