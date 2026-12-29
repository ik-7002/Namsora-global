
import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Header.css";

function Header() {
  const { totalQuantity, openCart } = useCart();

  return (
    <>
      <div className="announcement">
        CHOCOLATE & BAKING INGREDIENTS FROM TRUSTED BRANDS · WHOLESALE SUPPLIES
      </div>

      <header className="site-header">
        <Link
          to="/"
          className="site-brand"
          aria-label="Namsora Global home"
        >
          <img
            src="/images/namsora-logo.png"
            alt="Namsora Global"
            className="site-logo"
          />
        </Link>

        <nav className="site-navigation" aria-label="Main navigation">

          <NavLink to="/" end>HOME</NavLink>

          <NavLink to="/products">PRODUCTS</NavLink>

          <NavLink to="/about">ABOUT US</NavLink>

          <NavLink to="/contact">CONTACT</NavLink>

          <button
            type="button"
            className="cart-nav-link"
            onClick={openCart}
            aria-label={`Open shopping cart, ${totalQuantity} items`}
          >
            <span>CART</span>
            <span className="cart-count">
              {totalQuantity}
            </span>
          </button>

        </nav>
      </header>
    </>
  );
}

export default Header;
