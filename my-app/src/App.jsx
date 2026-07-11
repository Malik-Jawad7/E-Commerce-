import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Products from './components/Products';
import Services from './components/Services';
import Contact from './components/Contact';
import Cart from './components/Cart';
import ProductDetail from './components/ProductDetail';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setProducts([
          { id: 1, name: 'Wireless Headphones', description: 'Premium wireless headphones with active noise cancellation, 40-hour battery life.', price: 4999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop', rating: 4.5, stock: 25, brand: 'Sony' },
          { id: 2, name: 'Smart Watch', description: 'Track your fitness goals with GPS, heart rate monitor, sleep tracking.', price: 7999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop', rating: 4.2, stock: 18, brand: 'Apple' },
          { id: 3, name: 'Gaming Mouse', description: 'Ultra-lightweight gaming mouse with 16000 DPI sensor, RGB lighting.', price: 2999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop', rating: 4.3, stock: 30, brand: 'Logitech' },
          { id: 4, name: 'Mechanical Keyboard', description: 'Premium mechanical keyboard with Cherry MX switches, customizable RGB.', price: 5999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1618384887929-16ec33a5fd97?w=400&h=400&fit=crop', rating: 4.7, stock: 12, brand: 'Corsair' },
          { id: 5, name: '4K Monitor', description: 'Ultra HD 4K monitor with 144Hz refresh rate, 1ms response time.', price: 24999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop', rating: 4.8, stock: 8, brand: 'LG' },
          { id: 6, name: 'Laptop Backpack', description: 'Water-resistant laptop backpack with USB charging port.', price: 1999, category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop', rating: 4.1, stock: 45, brand: 'North Face' },
        ]);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('cart');
    if (saved) setCart(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity = (id, qty) => {
    if (qty <= 0) { removeFromCart(id); return; }
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: qty } : item
    ));
  };

  const getTotal = () => cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const getCount = () => cart.reduce((total, item) => total + item.quantity, 0);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <p>Loading Products...</p>
      </div>
    );
  }

  return (
    <Router>
      <div className="app">
        <Navbar cartCount={getCount()} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products products={products} addToCart={addToCart} />} />
          <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={
            <Cart 
              cart={cart} 
              removeFromCart={removeFromCart} 
              updateQuantity={updateQuantity} 
              total={getTotal()} 
            />
          } />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;