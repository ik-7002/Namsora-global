
import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <>
      <div className="announcement">
        QUALITY CHOCOLATES · BAKING INGREDIENTS · WHOLESALE SUPPLIES
      </div>

      <header className="site-header">

        <Link
          to="/"
          className="site-brand"
          aria-label="Namsora Global Home"
        >
          <img
            src="/images/namsora-logo.png"
            alt="Namsora Global"
            className="site-logo"
          />
        </Link>

        <nav
          className="site-navigation"
          aria-label="Main navigation"
        >
          <NavLink to="/" end>
            HOME
          </NavLink>

          <NavLink to="/shop">
            SHOP
          </NavLink>

          <NavLink to="/about">
            ABOUT US
          </NavLink>

          <NavLink to="/contact">
            CONTACT
          </NavLink>
        </nav>

      </header>
    </>
  );
}

export default Header;
