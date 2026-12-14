```jsx
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-content">

        {/* Brand */}
        <div className="footer-brand">

          <Link to="/" aria-label="Namsora Global home">
            <img
              src="/images/namsora-logo.png"
              alt="Namsora Global"
              className="footer-site-logo"
            />
          </Link>

          <p>
            Bringing quality ingredients to every creation.
          </p>

        </div>

        {/* Explore */}
        <div>
          <h3>EXPLORE</h3>

          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/about">About Us</Link>
        </div>

        {/* Information */}
        <div>
          <h3>INFORMATION</h3>

          <Link to="/contact">Contact Us</Link>
          <Link to="/contact">Wholesale Enquiries</Link>
        </div>

        {/* Contact Details */}
        <div className="footer-contact">

          <h3>LET'S CONNECT</h3>

          <p>
            Have a question? We'd love to hear from you.
          </p>

          <a href="mailto:namsoraglobal@gmail.com">
            namsoraglobal@gmail.com
          </a>

          <a href="tel:+919667442237">
            +91 9667442237
          </a>

          <p className="footer-address">
            787/88, Floor Ground,<br />
            Rishi Nagar, Shakur Basti,<br />
            Delhi - 110034
          </p>

          <a
            href="https://maps.google.com/?q=28.685520,77.128723"
            target="_blank"
            rel="noopener noreferrer"
          >
            VIEW ON GOOGLE MAPS ↗
          </a>

          <Link to="/contact">
            CONTACT US ↗
          </Link>

        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Namsora Global.
          All Rights Reserved.
        </p>

        <a href="#top">
          BACK TO TOP ↑
        </a>

      </div>

    </footer>
  );
}

export default Footer;
```
