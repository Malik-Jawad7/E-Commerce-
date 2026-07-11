import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <h3>🛍️ ShopVerse</h3>
            <p>
              Your premier online shopping destination for quality products 
              at the best prices.
            </p>
            <div className="social-links">
              <a href="#"><FaFacebook /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaYoutube /></a>
              <a href="#"><FaLinkedin /></a>
              <a href="#"><FaGithub /></a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/products">Products</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-section">
            <h4>Customer Service</h4>
            <Link to="/">Help Center</Link>
            <Link to="/">Returns Policy</Link>
            <Link to="/">Shipping Info</Link>
            <Link to="/">Privacy Policy</Link>
            <Link to="/">Terms & Conditions</Link>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>📧 support@shopverse.com</p>
            <p>📞 +92 300 1234567</p>
            <p>📍 Karachi, Pakistan</p>
            <p>🕐 Mon-Sat: 9AM - 6PM</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 ShopVerse. All rights reserved.</p>
          <p>Made with ❤️ in Pakistan</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;