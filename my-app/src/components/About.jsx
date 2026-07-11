import React from 'react';
import { FaUsers, FaAward, FaRocket, FaHeart, FaCheckCircle } from 'react-icons/fa';
import './About.css';

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-header">
          <h2>About <span>Us</span></h2>
          <p className="about-subtitle">Learn more about who we are and what we do</p>
        </div>

        <div className="about-grid">
          <div className="about-content">
            <h3>Welcome to ShopVerse</h3>
            <p>
              ShopVerse is your premier online shopping destination, offering a curated selection 
              of high-quality products across multiple categories. We're passionate about providing 
              our customers with an exceptional shopping experience.
            </p>
            <p>
              Founded with a mission to make quality products accessible to everyone, we carefully 
              select each item in our collection to ensure it meets our high standards of quality 
              and value.
            </p>
            <div className="about-features">
              <div className="about-feature">
                <FaCheckCircle className="check-icon" />
                <span>Premium Quality Products</span>
              </div>
              <div className="about-feature">
                <FaCheckCircle className="check-icon" />
                <span>Secure & Fast Delivery</span>
              </div>
              <div className="about-feature">
                <FaCheckCircle className="check-icon" />
                <span>100% Customer Satisfaction</span>
              </div>
              <div className="about-feature">
                <FaCheckCircle className="check-icon" />
                <span>Easy Returns & Refunds</span>
              </div>
            </div>
          </div>

          <div className="about-stats-grid">
            <div className="about-stat-card">
              <FaUsers className="stat-icon" />
              <span className="stat-number">10,000+</span>
              <span className="stat-label">Happy Customers</span>
            </div>
            <div className="about-stat-card">
              <FaAward className="stat-icon" />
              <span className="stat-number">500+</span>
              <span className="stat-label">Products</span>
            </div>
            <div className="about-stat-card">
              <FaRocket className="stat-icon" />
              <span className="stat-number">4.8★</span>
              <span className="stat-label">Average Rating</span>
            </div>
            <div className="about-stat-card">
              <FaHeart className="stat-icon" />
              <span className="stat-number">98%</span>
              <span className="stat-label">Satisfaction Rate</span>
            </div>
          </div>
        </div>

        <div className="about-mission">
          <div className="mission-card">
            <h3>🎯 Our Mission</h3>
            <p>
              To provide a seamless and enjoyable online shopping experience by offering 
              high-quality products, competitive prices, and exceptional customer service.
            </p>
          </div>
          <div className="mission-card">
            <h3>👁️ Our Vision</h3>
            <p>
              To become Pakistan's most trusted and preferred online shopping destination, 
              known for quality, reliability, and customer satisfaction.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;