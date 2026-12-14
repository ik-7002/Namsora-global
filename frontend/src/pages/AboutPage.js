
import React from "react";
import "./AboutPage.css";

function AboutPage() {
  return (
    <div className="website">

      {/* Announcement Bar */}
      <div className="announcement">
        CHOCOLATE • BAKING INGREDIENTS • WHOLESALE SUPPLIES
      </div>

      {/* Header */}
      <header className="header">
        <a href="/" className="brand">
          <span className="brand-name">NAMSORA GLOBAL</span>
          <span className="brand-subtitle">
            CHOCOLATES & BAKING INGREDIENTS
          </span>
        </a>

        <nav className="navigation">
          <a href="/">HOME</a>
          <a href="/products">SHOP</a>
          <a href="/about" className="active">ABOUT US</a>
          <a href="/contact">CONTACT</a>
        </nav>

        <div className="header-links">
          <a href="/products" aria-label="Shop products">SHOP NOW ↗</a>
        </div>
      </header>

      {/* Page Heading */}
      <main className="about-page">

        <section className="about-heading">
          <span className="eyebrow">A LITTLE ABOUT US</span>
          <h1>Our Story</h1>
          <div className="heading-line"></div>
          <p>
            Bringing quality ingredients and sweetness to every creation.
          </p>
        </section>

        {/* Introduction */}
        <section className="about-intro">
          <div className="intro-label">
            <span>01 / WELCOME</span>
          </div>

          <div className="intro-content">
            <h2>
              Welcome to <span>Namsora Global!</span>
            </h2>

            <p className="intro-highlight">
              We're so glad you're here.
            </p>

            <p>
              At Namsora Global, we supply chocolate and bakery raw
              materials to people who love creating sweet things.
              Whether you're a home baker, a chocolatier, a café or a
              growing bakery business, we're here to help you find
              what you need.
            </p>

            <a href="/products" className="text-link">
              EXPLORE OUR COLLECTION <span>↗</span>
            </a>
          </div>
        </section>

        {/* What We Offer */}
        <section className="about-section offer-section">
          <div className="section-number">02</div>

          <div className="section-content">
            <span className="eyebrow">OUR COLLECTION</span>
            <h2>What We Offer</h2>

            <p>
              A range of chocolate and baking ingredients for everyday
              treats, festive boxes and bulk orders.
            </p>

            <a href="/products" className="section-link">
              DISCOVER OUR PRODUCTS <span>→</span>
            </a>
          </div>

          <div className="offer-decoration">
            <span className="decoration-circle"></span>
            <span className="decoration-text">MADE FOR CREATIVITY</span>
          </div>
        </section>

        {/* What We Believe */}
        <section className="about-section belief-section">
          <div className="section-number">03</div>

          <div className="section-content">
            <span className="eyebrow">OUR PHILOSOPHY</span>
            <h2>What We Believe</h2>

            <p>
              Great creations start with good ingredients. We focus
              on quality, fair pricing and friendly, honest service.
            </p>

            <div className="belief-points">
              <div className="belief-point">
                <span>01</span>
                <p>Quality ingredients</p>
              </div>

              <div className="belief-point">
                <span>02</span>
                <p>Fair pricing</p>
              </div>

              <div className="belief-point">
                <span>03</span>
                <p>Honest service</p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Promise */}
        <section className="promise-section">
          <span className="eyebrow">04 / OUR COMMITMENT</span>

          <h2>Our Promise</h2>

          <div className="promise-divider"></div>

          <p>
            We'll treat every order with care, whether it's small
            or large. If you're unsure what to pick, just ask and
            we'll be happy to help.
          </p>

          <a href="/contact" className="promise-button">
            GET IN TOUCH <span>↗</span>
          </a>
        </section>

        {/* Closing Message */}
        <section className="closing-section">
          <span className="eyebrow">THANK YOU FOR BEING HERE</span>

          <h2>
            Every great creation<br />
            starts with something good.
          </h2>

          <p>
            Thank you for visiting. We look forward to being a part
            of your next creation.
          </p>

          <a href="/products" className="closing-link">
            SHOP OUR COLLECTION →
          </a>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">

        <div className="footer-main">

          <div className="footer-brand">
            <a href="/" className="footer-logo">
              NAMSORA GLOBAL
            </a>

            <p>CHOCOLATES & BAKING INGREDIENTS</p>

            <span>
              Bringing quality ingredients to every creation.
            </span>
          </div>

          <div className="footer-column">
            <h3>EXPLORE</h3>
            <a href="/">Home</a>
            <a href="/products">Shop</a>
            <a href="/about">About Us</a>
          </div>

          <div className="footer-column">
            <h3>INFORMATION</h3>
            <a href="/contact">Contact Us</a>
            <a href="/products">Our Products</a>
            <a href="/contact">Wholesale Enquiries</a>
          </div>

          <div className="footer-column footer-contact">
            <h3>LET'S CONNECT</h3>
            <p>
              Have a question or looking for something special?
            </p>
            <a href="/contact" className="footer-contact-link">
              TALK TO US ↗
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Namsora Global. All Rights Reserved.</p>
          <a href="/">BACK TO TOP ↑</a>
        </div>

      </footer>

    </div>
  );
}

export default AboutPage;
