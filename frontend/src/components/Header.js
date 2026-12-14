```jsx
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

        {/* Logo */}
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

        {/* Navigation */}
        <nav
          className="site-navigation"
          aria-label="Main navigation"
        >
          <NavLink to="/" end>
            HOME
          </NavLink>

          <NavLink to="/products">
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
```
