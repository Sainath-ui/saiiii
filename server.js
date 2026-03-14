// =============================================
// server.js - The Backend (Brain of the website)
// =============================================
// This file runs on Node.js and handles:
// 1. Serving HTML pages to the browser
// 2. Receiving form data (like contact or orders)
// 3. Providing product data via an API

// --- Import required packages ---
const express = require('express');   // Web framework for Node.js
const bodyParser = require('body-parser'); // Helps read form data
const cors = require('cors');         // Allows browser to talk to server
const path = require('path');         // Helps work with file paths

// --- Create the app ---
const app = express();
const PORT = 3000; // The port our server listens on

// --- Middleware (tools that process every request) ---
app.use(cors());                          // Allow all origins
app.use(bodyParser.json());               // Read JSON data from requests
app.use(bodyParser.urlencoded({ extended: true })); // Read form data
app.use(express.static('public'));        // Serve files from 'public' folder

// =============================================
// PRODUCT DATA (In a real app, this would be in a database)
// =============================================
const products = [
  {
    id: 1,
    name: "Rose Glow Serum",
    category: "skincare",
    price: 1299,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80",
    description: "Hydrating rose serum for glowing skin. Packed with Vitamin C and hyaluronic acid.",
    badge: "Best Seller"
  },
  {
    id: 2,
    name: "Velvet Matte Lipstick",
    category: "makeup",
    price: 599,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1586495777744-4e6232bf2278?w=400&q=80",
    description: "Long-lasting matte lipstick available in 20 beautiful shades.",
    badge: "New"
  },
  {
    id: 3,
    name: "Argan Hair Oil",
    category: "haircare",
    price: 899,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=400&q=80",
    description: "Nourishing argan oil for silky smooth hair. Reduces frizz instantly.",
    badge: "Popular"
  },
  {
    id: 4,
    name: "Sunscreen SPF 50",
    category: "skincare",
    price: 749,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80",
    description: "Lightweight SPF 50 sunscreen with no white cast. Daily protection.",
    badge: "Must Have"
  },
  {
    id: 5,
    name: "Eyeshadow Palette",
    category: "makeup",
    price: 1499,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&q=80",
    description: "12-shade eyeshadow palette with matte and shimmer shades.",
    badge: "Trending"
  },
  {
    id: 6,
    name: "Moisturizing Face Cream",
    category: "skincare",
    price: 999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&q=80",
    description: "Rich moisturizing cream with shea butter and ceramides.",
    badge: "Sale"
  }
];

// Store for contact messages (in real app, save to database)
const messages = [];

// Store for cart items (in real app, use sessions/database)
const cart = [];

// =============================================
// ROUTES (API Endpoints - URLs the frontend calls)
// =============================================

// GET /api/products - Return all products or filter by category
app.get('/api/products', (req, res) => {
  const { category } = req.query; // Get ?category=skincare from URL
  
  if (category && category !== 'all') {
    // Filter products by category
    const filtered = products.filter(p => p.category === category);
    res.json({ success: true, products: filtered });
  } else {
    // Return all products
    res.json({ success: true, products: products });
  }
  
  console.log(`📦 Products requested. Category: ${category || 'all'}`);
});

// GET /api/products/:id - Return a single product by ID
app.get('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  
  if (product) {
    res.json({ success: true, product });
  } else {
    res.status(404).json({ success: false, message: 'Product not found' });
  }
});

// POST /api/contact - Receive contact form submissions
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  
  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ 
      success: false, 
      message: 'Please fill in all fields.' 
    });
  }
  
  // Save the message (in real app, save to DB or send email)
  const newMessage = {
    id: messages.length + 1,
    name,
    email,
    message,
    date: new Date().toISOString()
  };
  messages.push(newMessage);
  
  console.log(`📬 New contact message from: ${name} (${email})`);
  
  res.json({ 
    success: true, 
    message: `Thank you ${name}! We'll get back to you soon.` 
  });
});

// POST /api/cart - Add item to cart
app.post('/api/cart', (req, res) => {
  const { productId } = req.body;
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  
  // Check if already in cart
  const existing = cart.find(item => item.productId === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ productId, quantity: 1, product });
  }
  
  console.log(`🛒 Added to cart: ${product.name}`);
  res.json({ success: true, message: `${product.name} added to cart!`, cartCount: cart.length });
});

// GET /api/cart - Get all cart items
app.get('/api/cart', (req, res) => {
  res.json({ success: true, cart, total: cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) });
});

// GET / - Serve the main HTML page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// =============================================
// START THE SERVER
// =============================================
app.listen(PORT, () => {
  console.log('');
  console.log('🌸 ================================= 🌸');
  console.log(`   Cosmetic Website Server Running!`);
  console.log(`   Open: http://localhost:${PORT}`);
  console.log('🌸 ================================= 🌸');
  console.log('');
  console.log('Available API endpoints:');
  console.log('  GET  /api/products         - Get all products');
  console.log('  GET  /api/products?category=skincare - Filter products');
  console.log('  GET  /api/products/:id     - Get single product');
  console.log('  POST /api/contact          - Submit contact form');
  console.log('  POST /api/cart             - Add to cart');
  console.log('  GET  /api/cart             - View cart');
  console.log('');
});
