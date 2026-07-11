const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// ============================================
// 🛍️ 20 PRODUCTS WITH REAL IMAGES FROM UNSPLASH
// ============================================

const products = [
  // Electronics
  {
    id: 1,
    name: 'Wireless Noise Cancelling Headphones',
    description: 'Premium wireless headphones with active noise cancellation, 40-hour battery life, and superior sound quality.',
    price: 14999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    rating: 4.7,
    stock: 25
  },
  {
    id: 2,
    name: 'Smart Fitness Watch',
    description: 'Track your fitness goals with GPS, heart rate monitor, sleep tracking, and 7-day battery life.',
    price: 24999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    rating: 4.5,
    stock: 18
  },
  {
    id: 3,
    name: 'Wireless Gaming Mouse',
    description: 'Ultra-lightweight gaming mouse with 16000 DPI sensor, RGB lighting, and 70-hour battery.',
    price: 8999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop',
    rating: 4.6,
    stock: 30
  },
  {
    id: 4,
    name: 'Mechanical RGB Keyboard',
    description: 'Premium mechanical keyboard with Cherry MX switches, customizable RGB, and N-key rollover.',
    price: 15999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1672211775632-bcb4b68eb2bd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njd8fHJnYiUyMGtleWJvYXJkfGVufDB8fDB8fHww',
    rating: 4.8,
    stock: 12
  },
  {
    id: 5,
    name: '27-inch 4K Gaming Monitor',
    description: 'Ultra HD 4K monitor with 144Hz refresh rate, 1ms response time, and HDR support.',
    price: 49999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop',
    rating: 4.9,
    stock: 8
  },
  {
    id: 6,
    name: 'USB-C 7-in-1 Hub',
    description: 'Expand your laptop with HDMI, Ethernet, USB 3.0, SD card reader, and power delivery.',
    price: 6999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1760462787743-eeb9a211769d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHVzYiUyMGMlMjBodWJ8ZW58MHx8MHx8fDA%3D',
    rating: 4.3,
    stock: 40
  },

  // Smartphones & Accessories
  {
    id: 7,
    name: 'Premium Wireless Charger',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices, 15W fast charge.',
    price: 4999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop',
    rating: 4.2,
    stock: 35
  },
  {
    id: 8,
    name: 'Durable Phone Case',
    description: 'Shockproof, military-grade protection case with raised bezels and drop protection.',
    price: 2999,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1592890288564-76628a30a657?w=400&h=400&fit=crop',
    rating: 4.1,
    stock: 50
  },

  // Audio
  {
    id: 9,
    name: 'Portable Bluetooth Speaker',
    description: 'Waterproof Bluetooth speaker with 360° sound, 20-hour battery, and built-in mic.',
    price: 8999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    rating: 4.4,
    stock: 20
  },

  // Fashion & Wearables
  {
    id: 10,
    name: 'Smart Fitness Band',
    description: 'Track steps, calories, sleep, and heart rate with this sleek fitness band.',
    price: 5999,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=400&h=400&fit=crop',
    rating: 4.0,
    stock: 45
  },

  // Home & Office
  {
    id: 11,
    name: 'Laptop Backpack',
    description: 'Water-resistant laptop backpack with USB charging port and anti-theft design.',
    price: 3999,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    rating: 4.3,
    stock: 28
  },
  {
    id: 12,
    name: 'Smart LED Desk Lamp',
    description: 'Adjustable desk lamp with color temperature control and USB charging port.',
    price: 6999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
    rating: 4.2,
    stock: 15
  },

  // Cameras & Photography
  {
    id: 13,
    name: '4K Action Camera',
    description: 'Waterproof 4K action camera with image stabilization and dual screens.',
    price: 22999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop',
    rating: 4.6,
    stock: 10
  },

  // Gaming
  {
    id: 14,
    name: 'Gaming Headset',
    description: 'Professional gaming headset with surround sound, noise-canceling mic, and RGB.',
    price: 12999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=400&fit=crop',
    rating: 4.7,
    stock: 22
  },

  // Accessories
  {
    id: 15,
    name: 'Stylish Smartwatch Band',
    description: 'Premium silicone band for smartwatches, available in multiple colors.',
    price: 1499,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop',
    rating: 3.9,
    stock: 60
  },
  {
    id: 16,
    name: 'Wireless Earbuds',
    description: 'True wireless earbuds with noise isolation, touch controls, and charging case.',
    price: 7999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop',
    rating: 4.5,
    stock: 32
  },

  // Desk Accessories
  {
    id: 17,
    name: 'Adjustable Laptop Stand',
    description: 'Ergonomic laptop stand with adjustable height, foldable and portable design.',
    price: 4999,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
    rating: 4.4,
    stock: 18
  },
  {
    id: 18,
    name: 'USB Desk Fan',
    description: 'Quiet USB-powered desk fan with 3-speed settings and 360° rotation.',
    price: 2499,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1619983081563-430f63602796?w=400&h=400&fit=crop',
    rating: 4.0,
    stock: 25
  },

  // Phone Accessories
  {
    id: 19,
    name: 'Phone Gimbal Stabilizer',
    description: '3-axis smartphone gimbal with face tracking, time-lapse, and panorama modes.',
    price: 14999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1638243293044-bbf4694b07c7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fFBob25lJTIwR2ltYmFsJTIwU3RhYmlsaXplcnxlbnwwfHwwfHx8MA%3D%3D',
    rating: 4.3,
    stock: 14
  },
  {
    id: 20,
    name: 'Smart Notebook',
    description: 'Reusable smart notebook with cloud sync, digitize your notes instantly.',
    price: 5999,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&h=400&fit=crop',
    rating: 4.2,
    stock: 20
  }
];

// ============================================
// 🛣️ API ROUTES
// ============================================

// Get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Get single product by ID
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});

// Get products by category
app.get('/api/products/category/:category', (req, res) => {
  const filtered = products.filter(p => 
    p.category.toLowerCase() === req.params.category.toLowerCase()
  );
  res.json(filtered);
});

// ============================================
// 🚀 START SERVER
// ============================================

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('');
  console.log('='.repeat(50));
  console.log('🚀 SERVER STARTED SUCCESSFULLY!');
  console.log('='.repeat(50));
  console.log(`📍 Server running on: http://localhost:${PORT}`);
  console.log(`📦 ${products.length} products available`);
  console.log('');
  console.log('📌 Test APIs:');
  console.log(`   GET  http://localhost:${PORT}/api/products`);
  console.log(`   GET  http://localhost:${PORT}/api/products/1`);
  console.log('='.repeat(50));
  console.log('');
});