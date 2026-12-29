
import React, { useState } from "react";
import "./ContactPage.css";

const WHATSAPP_NUMBER = "919667442237";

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
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const selectInquiry = (type) => {
    setInquiryType(type);

    document.getElementById("inquiry-form")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `NAMSORA GLOBAL ENQUIRY

Inquiry Type: ${inquiryType}
Name: ${formData.name}
Company: ${formData.company || "Not provided"}
Email: ${formData.email}
Phone: ${formData.phone}
Subject: ${formData.subject || "Not provided"}

Message:
${formData.message}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="website">

      <div className="announcement">
        DISCOVER QUALITY. CREATE SOMETHING EXTRAORDINARY.
      </div>

      <div className="breadcrumb">
        <a href="/">Home</a>
        <span>›</span>
        <span>Contact</span>
      </div>

      <main id="contact">

        {/* INTRODUCTION */}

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


        {/* INQUIRY OPTIONS */}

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


        {/* CONTACT FORM */}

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
                <option value="Business Partnership">
                  Business Partnership
                </option>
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
              SEND INQUIRY ON WHATSAPP <span>→</span>
            </button>

          </form>

        </section>


        {/* CONTACT DETAILS */}

        <section className="contact-details">

          {/* INTRODUCTION */}

          <div className="contact-details-intro">

            <p className="eyebrow">GET IN TOUCH</p>

            <h2>Let's Connect.</h2>

            <p>
              For questions, orders and business partnerships,
              contact the Namsora Global team.
            </p>

            <button
              className="text-link"
              onClick={() => selectInquiry("Wholesale Inquiry")}
            >
              Make a business inquiry →
            </button>

          </div>


          {/* EMAIL */}

          <div className="contact-detail">

            <h3>EMAIL</h3>

            <a href="mailto:namsoraglobal@gmail.com">
              namsoraglobal@gmail.com
            </a>

          </div>


          {/* PHONE */}

          <div className="contact-detail">

            <h3>PHONE</h3>

            <p className="contact-person">
              Vinit Kumar Manchanda
            </p>

            <a href="tel:+919667442237">
              +91 9667442237
            </a>

            <a
              href="https://wa.me/919667442237"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-action-link"
            >
              Chat with us on WhatsApp ↗
            </a>

          </div>


          {/* ADDRESS */}

          <div className="contact-detail">

            <h3>ADDRESS</h3>

            <p className="contact-address">
              House No. 787/88, Ground Floor,<br />
              Rishi Nagar, Shakur Basti,<br />
              Delhi - 110034
            </p>

            <a
              className="contact-action-link"
              href="https://maps.google.com/?q=28.685520,77.128723"
              target="_blank"
              rel="noopener noreferrer"
            >
              VIEW ON GOOGLE MAPS ↗
            </a>

          </div>

        </section>

      </main>

    </div>
  );
}

export default ContactPage;
