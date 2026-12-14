
import React, { useState } from "react";
import "./ContactPage.css";

const CONTACT_EMAIL = "namsoraglobal@gmail.com";
// Replace this with your actual business email.

function ContactPage() {
  const [inquiryType, setInquiryType] = useState("General Inquiry");

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const selectInquiry = (type) => {
    setInquiryType(type);
    document.getElementById("inquiry-form")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailSubject = encodeURIComponent(
      `${inquiryType}: ${formData.subject || "New Inquiry"}`
    );

    const emailBody = encodeURIComponent(
      `Inquiry Type: ${inquiryType}

Name: ${formData.name}
Company: ${formData.company}
Email: ${formData.email}
Phone: ${formData.phone}

Subject: ${formData.subject}

Message:
${formData.message}`
    );

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${emailSubject}&body=${emailBody}`;
  };

  return (
    <div className="website">

      {/* Announcement Bar */}
      <div className="announcement">
        DISCOVER QUALITY. CREATE SOMETHING EXTRAORDINARY.
      </div>

      {/* Header */}
      <header className="header">
        <a href="/" className="brand">
          NAMSORA GLOBAL
          <span>CHOCOLATE & BAKING ESSENTIALS</span>
        </a>

        <nav className="navigation">
          <a href="/">HOME</a>
          <a href="/products">COLLECTION</a>
          <a href="/about">ABOUT US</a>
          <a href="#contact" className="active">CONTACT</a>
        </nav>

        <div className="header-links">
          <a href={`mailto:${CONTACT_EMAIL}`} aria-label="Email us">
            ✉
          </a>
          <a href="#contact" aria-label="Contact">
            CONTACT
          </a>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <a href="/">Home</a>
        <span>›</span>
        <span>Contact</span>
      </div>

      {/* Contact Introduction */}
      <main id="contact">

        <section className="contact-intro">
          <p className="eyebrow">WE ARE HERE TO HELP</p>

          <h1>CONTACT</h1>

          <p className="intro-text">
            Have a question or looking to work with us?
            We'd love to hear from you.
          </p>

          <p className="intro-subtext">
            Please select the type of inquiry below and
            get in touch with the Namsora Global team.
          </p>
        </section>

        {/* Inquiry Options */}
        <section className="inquiry-options">

          <div className="inquiry-card">
            <p className="eyebrow">BUSINESS ENQUIRIES</p>

            <h2>WHOLESALE</h2>

            <p>
              Interested in bulk chocolate orders or
              business partnerships? We work with bakeries,
              cafes, restaurants, retailers and distributors.
            </p>

            <ul>
              <li>Bulk chocolate orders</li>
              <li>Bakery and dessert ingredients</li>
              <li>Retail and distribution partnerships</li>
              <li>Business and corporate enquiries</li>
            </ul>

            <button
              className="inquiry-button"
              onClick={() => selectInquiry("Wholesale Inquiry")}
            >
              GO TO WHOLESALE FORM <span>→</span>
            </button>
          </div>

          <div className="inquiry-card">
            <p className="eyebrow">CUSTOMER SUPPORT</p>

            <h2>OTHER INQUIRIES</h2>

            <p>
              Have questions about our products, orders,
              availability or anything else? Send us a message.
            </p>

            <ul>
              <li>Product-related questions</li>
              <li>Order-related enquiries</li>
              <li>Product availability</li>
              <li>General customer support</li>
            </ul>

            <button
              className="inquiry-button"
              onClick={() => selectInquiry("General Inquiry")}
            >
              GO TO CONTACT FORM <span>→</span>
            </button>
          </div>

        </section>

        {/* Contact Form */}
        <section className="form-section" id="inquiry-form">

          <p className="eyebrow">GET IN TOUCH</p>

          <h2>Send Us An Inquiry</h2>

          <p className="form-description">
            Fill in the details below. Our team will be happy
            to assist you.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Inquiry Type *</label>

              <select
                value={inquiryType}
                onChange={(e) => setInquiryType(e.target.value)}
                required
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Wholesale Inquiry">Wholesale Inquiry</option>
                <option value="Product Inquiry">Product Inquiry</option>
                <option value="Order Inquiry">Order Inquiry</option>
                <option value="Business Partnership">Business Partnership</option>
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Company Name</label>
                <input
                  type="text"
                  name="company"
                  placeholder="Enter company name"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="What is your inquiry about?"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Your Message *</label>
              <textarea
                name="message"
                rows="6"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <p className="required-note">
              * Indicates a required field.
            </p>

            <button type="submit" className="submit-button">
              SUBMIT INQUIRY <span>→</span>
            </button>

          </form>
        </section>

        {/* Contact Information */}
        <section className="contact-details">
          <div>
            <p className="eyebrow">GET IN TOUCH</p>
            <h2>Let's Connect.</h2>
            <p>
              For questions and assistance, reach out to
              our team through email.
            </p>
          </div>

          <div className="detail-item">
            <span>EMAIL</span>
            <a href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </div>

          <div className="detail-item">
            <span>BUSINESS</span>
            <p>Wholesale & Business Partnerships</p>
            <button
              className="text-link"
              onClick={() => selectInquiry("Wholesale Inquiry")}
            >
              Make a business inquiry →
            </button>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">

        <div className="footer-brand">
          <a href="/" className="brand footer-logo">
            NAMSORA GLOBAL
            <span>CHOCOLATE & BAKING ESSENTIALS</span>
          </a>
          <p>
            Bringing quality chocolate and baking essentials
            closer to every creation.
          </p>
        </div>

        <div className="footer-column">
          <h3>EXPLORE</h3>
          <a href="/">Home</a>
          <a href="/products">Our Collection</a>
          <a href="/about">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-column">
          <h3>SUPPORT</h3>
          <a href="#inquiry-form">Customer Support</a>
          <a href="#inquiry-form" onClick={() => setInquiryType("Order Inquiry")}>
            Order Inquiries
          </a>
          <a href="#inquiry-form" onClick={() => setInquiryType("Wholesale Inquiry")}>
            Wholesale
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`}>Email Us</a>
        </div>

        <div className="footer-column">
          <h3>FOLLOW US</h3>
          <p>Follow Namsora Global for updates and new collections.</p>
          {/* Replace # with your actual social media URLs */}
          <div className="social-links">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
              Facebook ↗
            </a>
          </div>
        </div>

      </footer>

      <div className="copyright">
        © {new Date().getFullYear()} Namsora Global. All Rights Reserved.
      </div>

    </div>
  );
}

export default ContactPage;
