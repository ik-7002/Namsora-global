
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SideCart from "./components/SideCart";

import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import CartPage from "./pages/CartPage";
import PolicyPage from "./pages/PolicyPage";
import ProductDetailPage from "./pages/ProductDetailPage";

import { CartProvider } from "./context/CartContext";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />
      <CartProvider>

        <div className="app-container">

          <Header />

          <SideCart />

          <main className="main-content">
            <Routes>
            
              <Route path="/" element={<HomePage />} />

              <Route path="/shop" element={<ShopPage />} />

              <Route path="/products" element={<ShopPage />} />

              <Route path="/products/:productId" element={<ProductDetailPage />} />

              <Route path="/cart" element={<CartPage />} />

              <Route path="/about" element={<AboutPage />} />

              <Route path="/contact" element={<ContactPage />} />

              <Route path="/privacy-policy" element={<PolicyPage />} />
              <Route path="/refund-policy" element={<PolicyPage />} />
              <Route path="/shipping-policy" element={<PolicyPage />} />
              <Route path="/terms-and-conditions" element={<PolicyPage />} />

              <Route
                path="*"
                element={<Navigate to="/" replace />}
              />

            </Routes>
          </main>

          <Footer />

        </div>

      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
