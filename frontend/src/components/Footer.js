
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-content">

        <div>
          <h2>NAMSORA GLOBAL</h2>
          <small>CHOCOLATES & BAKING INGREDIENTS</small>
          <p>
            Bringing quality ingredients to every creation.
          </p>
        </div>

        <div>
          <h3>EXPLORE</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/about">About Us</Link>
        </div>

        <div>
          <h3>INFORMATION</h3>
          <Link to="/contact">Contact Us</Link>
          <Link to="/contact">Wholesale Enquiries</Link>
        </div>

        <div>
          <h3>LET'S CONNECT</h3>
          <p>Have a question? We'd love to hear from you.</p>
          <Link to="/contact">CONTACT US ↗</Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Namsora Global.
          All Rights Reserved.
        </p>
        <a href="#top">BACK TO TOP ↑</a>
      </div>

    </footer>
  );
}

export default Footer;
