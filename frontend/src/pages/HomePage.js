import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

// These image files are included in public/images in the uploaded project.
const slides = [
  { image: "van-houten-signature-chocolate-blocks.webp", label: "Van Houten Signature Chocolate" },
  { image: "morde-chocolate-slab.webp", label: "Morde Chocolate Essentials" },
  { image: "van-houten-semi-sweet-dark-compound.webp", label: "Professional Chocolate Ingredients" },
  { image: "malas-raspberry-fruit-filling.webp", label: "Fruit Fillings for Beautiful Creations" },
  { image: "nutella-hazelnut-cocoa-spread.webp", label: "Hazelnut Cocoa Spread" },
  { image: "morde-compound-bar-varieties.webp", label: "Chocolate for Every Creation" },
  { image: "malas-blueberry-fruit-filling.webp", label: "Mala's Fruit Fillings" },
  { image: "van-houten-signature-dark-compound-1kg.webp", label: "Van Houten Dark Compound" }
];

function HeroSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const changeSlide = (direction) => {
    setCurrentSlide((current) => (current + direction + slides.length) % slides.length);
  };

  const current = slides[currentSlide];

  return (
    <section className="hero-slider" aria-label="Featured collection">
      <div className="hero-copy">
        <p className="eyebrow">THE ART OF BETTER BAKING</p>
        <h1>Ingredients for<br />beautiful creations.</h1>
        <p>Chocolate, flavour and fruit ingredients selected for makers.</p>
        <Link to="/products" className="hero-link">EXPLORE THE COLLECTION ↗</Link>
      </div>

      <div className="hero-visual">
        <img
          key={current.image}
          src={`/images/${current.image}`}
          alt={current.label}
          onError={(event) => {
            event.currentTarget.style.visibility = "hidden";
          }}
        />
        <div className="hero-image-caption">{current.label}</div>
        <div className="hero-controls">
          <button type="button" onClick={() => changeSlide(-1)} aria-label="Previous slide">←</button>
          <span>{String(currentSlide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
          <button type="button" onClick={() => changeSlide(1)} aria-label="Next slide">→</button>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  useEffect(() => {
    document.title = "Namsora Global | Chocolate & Baking Ingredients";
  }, []);

  return (
    <div className="home-page">
      <HeroSlideshow />
      <section className="home-intro">
        <p className="eyebrow">NAMSORA GLOBAL</p>
        <h2>Quality ingredients. Endless possibilities.</h2>
        <p>Explore chocolates, professional baking ingredients, flavours and fruit fillings selected for makers.</p>
        <Link to="/products" className="home-shop-link">DISCOVER ALL PRODUCTS ↗</Link>
      </section>
    </div>
  );
}

export default HomePage;
