import React from 'react';
import { Link } from 'react-router-dom';
import { FaTrash, FaPlus, FaMinus, FaShoppingCart } from 'react-icons/fa';
import './Cart.css';

const Cart = ({ cart, removeFromCart, updateQuantity, total }) => {
  const handleCheckout = () => {
    alert('🎉 Order placed successfully! Thank you for shopping with ShopVerse!');
  };

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <span className="empty-icon">🛒</span>
        <h2>Your Cart is Empty</h2>
        <p>Browse our products and add items to your cart</p>
        <Link to="/products" className="shop-now-btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <section className="cart-section">
      <div className="cart-container">
        <h2>Shopping <span>Cart</span></h2>
        <div className="cart-grid">
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p className="cart-item-price">PKR {item.price.toLocaleString()}</p>
                </div>
                <div className="cart-item-actions">
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      <FaMinus />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <FaPlus />
                    </button>
                  </div>
                  <div className="item-total">
                    PKR {(item.price * item.quantity).toLocaleString()}
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="remove-btn"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>PKR {total.toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{total > 5000 ? 'FREE' : 'PKR 200'}</span>
            </div>
            <div className="summary-row discount-row">
              <span>Discount</span>
              <span>PKR 0</span>
            </div>
            <div className="summary-row total-row">
              <span>Total</span>
              <span>PKR {(total + (total > 5000 ? 0 : 200)).toLocaleString()}</span>
            </div>
            <button onClick={handleCheckout} className="checkout-btn">
              <FaShoppingCart /> Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;