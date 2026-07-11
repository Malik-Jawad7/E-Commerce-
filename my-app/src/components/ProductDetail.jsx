import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaArrowLeft, FaCheck, FaTruck, FaShieldAlt, FaUndo } from 'react-icons/fa';
import './ProductDetail.css';

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        // Fallback data
        const fallbackProducts = [
          { id: 1, name: 'Wireless Headphones', description: 'Premium wireless headphones with active noise cancellation, 40-hour battery life, and superior sound quality. Perfect for music lovers and professionals.', price: 4999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop', rating: 4.5, stock: 25, brand: 'Sony', color: 'Black' },
          { id: 2, name: 'Smart Watch', description: 'Track your fitness goals with GPS, heart rate monitor, sleep tracking, and 7-day battery life. Stylish design for everyday wear.', price: 7999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop', rating: 4.2, stock: 18, brand: 'Apple', color: 'Silver' },
          { id: 3, name: 'Gaming Mouse', description: 'Ultra-lightweight gaming mouse with 16000 DPI sensor, RGB lighting, and 70-hour battery. Perfect for competitive gaming.', price: 2999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&h=600&fit=crop', rating: 4.3, stock: 30, brand: 'Logitech', color: 'Black' },
          { id: 4, name: 'Mechanical Keyboard', description: 'Premium mechanical keyboard with Cherry MX switches, customizable RGB, and N-key rollover. Built for gamers and typists.', price: 5999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1618384887929-16ec33a5fd97?w=600&h=600&fit=crop', rating: 4.7, stock: 12, brand: 'Corsair', color: 'RGB' },
          { id: 5, name: '4K Monitor', description: 'Ultra HD 4K monitor with 144Hz refresh rate, 1ms response time, and HDR support. Perfect for gaming and creative work.', price: 24999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&h=600&fit=crop', rating: 4.8, stock: 8, brand: 'LG', color: 'Black' },
          { id: 6, name: 'Laptop Backpack', description: 'Water-resistant laptop backpack with USB charging port and anti-theft design. Perfect for students and professionals.', price: 1999, category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop', rating: 4.1, stock: 45, brand: 'North Face', color: 'Gray' },
        ];
        const found = fallbackProducts.find(p => p.id === parseInt(id));
        setProduct(found || fallbackProducts[0]);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }
    }
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    return (
      <>
        {[...Array(fullStars)].map((_, i) => (
          <FaStar key={`full-${i}`} className="star filled" />
        ))}
        {halfStar && <FaStar className="star half" />}
        {[...Array(emptyStars)].map((_, i) => (
          <FaStar key={`empty-${i}`} className="star" />
        ))}
      </>
    );
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <p>Loading Product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="not-found">
        <h2>Product Not Found</h2>
        <Link to="/products" className="btn-primary">Back to Products</Link>
      </div>
    );
  }

  return (
    <section className="product-detail-section">
      <div className="product-detail-container">
        <button onClick={() => navigate(-1)} className="back-btn">
          <FaArrowLeft /> Back
        </button>

        <div className="product-detail-grid">
          {/* Product Image */}
          <div className="product-detail-image">
            <img 
              src={product.image} 
              alt={product.name}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/600x600/1a1a2e/00d4ff?text=Product';
              }}
            />
            {product.stock > 0 && (
              <div className="stock-badge in-stock">
                <FaCheck /> In Stock
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="product-detail-info">
            <div className="product-category-badge">{product.category}</div>
            <h1>{product.name}</h1>
            
            <div className="product-rating-section">
              <div className="stars">{renderStars(product.rating)}</div>
              <span className="rating-text">{product.rating} out of 5</span>
            </div>

            <div className="product-price-section">
              <span className="product-price">PKR {product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="original-price">PKR {product.originalPrice.toLocaleString()}</span>
              )}
            </div>

            <div className="product-detail-description">
              <p>{product.description}</p>
            </div>

            <div className="product-specs">
              {product.brand && (
                <div className="spec-item">
                  <span className="spec-label">Brand:</span>
                  <span className="spec-value">{product.brand}</span>
                </div>
              )}
              {product.color && (
                <div className="spec-item">
                  <span className="spec-label">Color:</span>
                  <span className="spec-value">{product.color}</span>
                </div>
              )}
              <div className="spec-item">
                <span className="spec-label">Stock:</span>
                <span className="spec-value" style={{ color: product.stock > 10 ? '#6bcb77' : '#ff6b6b' }}>
                  {product.stock > 0 ? `${product.stock} units available` : 'Out of Stock'}
                </span>
              </div>
            </div>

            <div className="quantity-section">
              <label>Quantity:</label>
              <div className="quantity-controls">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span>{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
            </div>

            <div className="product-actions">
              <button 
                className="add-to-cart-btn large"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <FaShoppingCart /> Add to Cart
              </button>
            </div>

            <div className="product-guarantees">
              <div className="guarantee-item">
                <FaTruck />
                <span>Free Shipping on orders over PKR 5,000</span>
              </div>
              <div className="guarantee-item">
                <FaShieldAlt />
                <span>Secure Payment Guaranteed</span>
              </div>
              <div className="guarantee-item">
                <FaUndo />
                <span>30-Day Easy Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="product-tabs">
          <div className="tabs-header">
            <button 
              className={activeTab === 'description' ? 'active' : ''}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
            <button 
              className={activeTab === 'reviews' ? 'active' : ''}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews
            </button>
            <button 
              className={activeTab === 'shipping' ? 'active' : ''}
              onClick={() => setActiveTab('shipping')}
            >
              Shipping Info
            </button>
          </div>

          <div className="tabs-content">
            {activeTab === 'description' && (
              <div className="tab-panel">
                <h3>Product Description</h3>
                <p>{product.description}</p>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
                <ul className="features-list">
                  <li>✅ Premium quality materials</li>
                  <li>✅ Long-lasting durability</li>
                  <li>✅ Easy to use and maintain</li>
                  <li>✅ Comes with 1-year warranty</li>
                </ul>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="tab-panel">
                <h3>Customer Reviews</h3>
                <div className="review-summary">
                  <div className="review-rating">
                    <span className="big-rating">{product.rating}</span>
                    <div className="stars">{renderStars(product.rating)}</div>
                    <span>Based on 100+ reviews</span>
                  </div>
                </div>
                <div className="review-item">
                  <div className="review-header">
                    <strong>Ali Khan</strong>
                    <div className="stars">{renderStars(5)}</div>
                    <span className="review-date">2 weeks ago</span>
                  </div>
                  <p>Amazing product! Highly recommended. The quality is outstanding and delivery was fast.</p>
                </div>
                <div className="review-item">
                  <div className="review-header">
                    <strong>Fatima Ahmed</strong>
                    <div className="stars">{renderStars(4)}</div>
                    <span className="review-date">1 month ago</span>
                  </div>
                  <p>Great value for money. Works perfectly and looks stylish. Would buy again.</p>
                </div>
                <div className="review-item">
                  <div className="review-header">
                    <strong>Usman Malik</strong>
                    <div className="stars">{renderStars(5)}</div>
                    <span className="review-date">1 month ago</span>
                  </div>
                  <p>Excellent product! Exceeded my expectations. Customer service is also top-notch.</p>
                </div>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="tab-panel">
                <h3>Shipping Information</h3>
                <div className="shipping-info-grid">
                  <div className="shipping-item">
                    <FaTruck className="shipping-icon" />
                    <div>
                      <h4>Free Shipping</h4>
                      <p>Free delivery on orders above PKR 5,000</p>
                    </div>
                  </div>
                  <div className="shipping-item">
                    <FaShieldAlt className="shipping-icon" />
                    <div>
                      <h4>Secure Packaging</h4>
                      <p>All products are safely packaged for delivery</p>
                    </div>
                  </div>
                  <div className="shipping-item">
                    <FaUndo className="shipping-icon" />
                    <div>
                      <h4>Easy Returns</h4>
                      <p>30-day return policy for all products</p>
                    </div>
                  </div>
                </div>
                <div className="shipping-timeline">
                  <h4>Delivery Timeline</h4>
                  <p>🟢 Order Processing: 1-2 business days</p>
                  <p>🚚 Shipping: 2-3 business days (Major Cities)</p>
                  <p>📦 Delivery: 3-5 business days (Other Areas)</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;