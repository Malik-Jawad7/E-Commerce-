import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaTruck, FaShieldAlt, FaHeadset, FaArrowRight, FaStar } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  // 20 Featured Products with Images
  const featuredProducts = [
    { id: 1, name: 'Wireless Headphones', price: 4999, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop' },
    { id: 2, name: 'Smart Watch', price: 7999, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop' },
    { id: 3, name: 'Gaming Mouse', price: 2999, image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop' },
    { id: 4, name: 'Mechanical Keyboard', price: 5999, image: 'https://plus.unsplash.com/premium_photo-1683543124615-fb42e42c6201?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TWVjaGFuaWNhbCUyMEtleWJvYXJkfGVufDB8fDB8fHww' },
    { id: 5, name: '4K Monitor', price: 24999, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop' },
    { id: 6, name: 'Laptop Backpack', price: 1999, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop' },
    { id: 7, name: 'Bluetooth Speaker', price: 8999, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop' },
    { id: 8, name: 'Fitness Band', price: 5999, image: 'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=400&h=400&fit=crop' },
    { id: 9, name: 'Wireless Charger', price: 4999, image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop' },
    { id: 10, name: 'USB-C Hub', price: 6999, image: 'https://images.unsplash.com/photo-1760462787828-ad5b29cafb30?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fFVTQi1DJTIwSHVifGVufDB8fDB8fHww' },
    { id: 11, name: 'Phone Case', price: 2999, image: 'https://images.unsplash.com/photo-1592890288564-76628a30a657?w=400&h=400&fit=crop' },
    { id: 12, name: 'Desk Lamp', price: 6999, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop' },
    { id: 13, name: 'Action Camera', price: 22999, image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop' },
    { id: 14, name: 'Gaming Headset', price: 12999, image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=400&fit=crop' },
    { id: 15, name: 'Smartwatch Band', price: 1499, image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop' },
    { id: 16, name: 'Wireless Earbuds', price: 7999, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop' },
    { id: 17, name: 'Laptop Stand', price: 4999, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop' },
    { id: 18, name: 'USB Desk Fan', price: 2499, image: 'https://images.unsplash.com/photo-1619983081563-430f63602796?w=400&h=400&fit=crop' },
    { id: 19, name: 'Phone Gimbal', price: 14999, image: 'https://images.unsplash.com/photo-1595350742295-f26db02423cb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UGhvbmUlMjBHaW1iYWx8ZW58MHx8MHx8fDA%3D' },
    { id: 20, name: 'Smart Notebook', price: 5999, image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&h=400&fit=crop' }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">🔥 New Arrivals</div>
            <h1>
              Discover Amazing <br />
              <span className="gradient-text">Products</span> at Best Prices
            </h1>
            <p>
              Shop the latest trends in electronics, fashion, and more. 
              Quality products with guaranteed satisfaction.
            </p>
            <div className="hero-buttons">
              <Link to="/products" className="btn-primary">
                <FaShoppingCart /> Shop Now
              </Link>
              <Link to="/about" className="btn-secondary">
                Learn More <FaArrowRight />
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Happy Customers</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Products</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">4.8★</span>
                <span className="stat-label">Average Rating</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=600&fit=crop" 
                alt="Shopping"
                className="hero-main-image"
              />
              
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"><FaTruck /></div>
              <h3>Free Shipping</h3>
              <p>On orders over PKR 5,000</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><FaShieldAlt /></div>
              <h3>Secure Payment</h3>
              <p>100% secure transactions</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><FaHeadset /></div>
              <h3>24/7 Support</h3>
              <p>Dedicated customer service</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><FaStar /></div>
              <h3>Quality Products</h3>
              <p>Premium quality guaranteed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products - 20 Products */}
      <section className="featured-section">
        <div className="featured-container">
          <div className="section-header">
            <h2>Featured <span>Products</span></h2>
            <Link to="/products" className="view-all">
              View All <FaArrowRight />
            </Link>
          </div>
          <div className="featured-grid-20">
            {featuredProducts.map((product) => (
              <div key={product.id} className="featured-card">
                <div className="featured-image">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="featured-product-img"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x400/1a1a2e/00d4ff?text=Product';
                    }}
                  />
                </div>
                <div className="featured-info">
                  <h4>{product.name}</h4>
                  <p className="featured-price">PKR {product.price.toLocaleString()}</p>
                  <Link to="/products" className="featured-btn">View Details</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;