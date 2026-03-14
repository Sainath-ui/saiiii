// =============================================
// app.js - Frontend JavaScript
// =============================================
// This file runs in the BROWSER and handles:
// 1. Fetching products from our Node.js backend
// 2. Displaying products as cards on the page
// 3. Handling cart add/view functionality
// 4. Submitting the contact form to the backend

// --- Configuration ---
// This is the address of our Node.js backend server
const API_BASE = 'http://localhost:3000/api';

// --- State (data stored in memory) ---
let cartItems = [];       // List of items in cart
let cartCount = 0;        // Number of items in cart

// =============================================
// STEP 1: LOAD PRODUCTS WHEN PAGE OPENS
// =============================================
// This runs automatically when the page loads
document.addEventListener('DOMContentLoaded', () => {
  loadProducts('all');  // Load all products first
});

// =============================================
// FUNCTION: loadProducts
// Fetches products from the backend and displays them
// =============================================
async function loadProducts(category) {
  // Show loading text while we wait
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = '<div class="loading">✨ Loading products...</div>';

  try {
    // --- FETCH from backend ---
    // This is an HTTP GET request to our Node.js server
    // URL: http://localhost:3000/api/products?category=skincare
    const response = await fetch(`${API_BASE}/products?category=${category}`);
    
    // Convert the response to JavaScript object
    const data = await response.json();

    if (data.success && data.products.length > 0) {
      // Build HTML for each product card
      const cardsHTML = data.products.map(product => createProductCard(product)).join('');
      grid.innerHTML = cardsHTML;
    } else {
      grid.innerHTML = '<div class="loading">No products found in this category.</div>';
    }

  } catch (error) {
    // This error shows if the backend server is not running
    console.error('Error loading products:', error);
    grid.innerHTML = `
      <div class="loading">
        ⚠️ Could not connect to server.<br/>
        <small>Make sure Node.js server is running: <strong>node server.js</strong></small>
      </div>`;
  }
}

// =============================================
// FUNCTION: createProductCard
// Takes a product object and returns HTML string
// =============================================
function createProductCard(product) {
  // Format price in Indian Rupees
  const price = `₹${product.price.toLocaleString('en-IN')}`;
  
  // Create star rating display
  const stars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));
  
  // Return the HTML for one product card
  return `
    <div class="product-card">
      <!-- Badge (like "Best Seller", "New", etc.) -->
      <span class="product-badge">${product.badge}</span>
      
      <!-- Product Image -->
      <img class="product-img" 
           src="${product.image}" 
           alt="${product.name}"
           onerror="this.src='https://via.placeholder.com/400x220?text=Image+Not+Found'"/>
      
      <!-- Product Info -->
      <div class="product-info">
        <div class="product-name">${product.name}</div>
        <div class="product-desc">${product.description}</div>
        
        <div class="product-footer">
          <span class="product-price">${price}</span>
          <span class="product-rating">${stars} (${product.rating})</span>
        </div>
        
        <!-- When clicked, calls addToCart() with this product's ID -->
        <button class="add-to-cart" onclick="addToCart(${product.id})">
          🛒 Add to Cart
        </button>
      </div>
    </div>
  `;
}

// =============================================
// FUNCTION: filterProducts
// Called when filter buttons are clicked
// =============================================
function filterProducts(category, clickedButton) {
  // Update which button looks "active" (highlighted)
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  clickedButton.classList.add('active');
  
  // Load products filtered by the chosen category
  loadProducts(category);
}

// =============================================
// FUNCTION: addToCart
// Sends product to backend to add to cart
// =============================================
async function addToCart(productId) {
  try {
    // --- FETCH: POST request to backend ---
    // We're sending productId to the server
    const response = await fetch(`${API_BASE}/cart`, {
      method: 'POST',                          // POST = sending data
      headers: { 'Content-Type': 'application/json' }, // Tell server it's JSON
      body: JSON.stringify({ productId })      // Convert to JSON string
    });

    const data = await response.json();

    if (data.success) {
      // Update cart count number badge
      cartCount++;
      document.getElementById('cartCount').textContent = cartCount;
      
      // Show a nice toast notification
      showToast(`✅ ${data.message}`);
      
      // Refresh cart sidebar if it's open
      if (document.getElementById('cartSidebar').classList.contains('active')) {
        loadCartItems();
      }
    }

  } catch (error) {
    console.error('Cart error:', error);
    showToast('⚠️ Could not connect to server. Is it running?');
  }
}

// =============================================
// FUNCTION: toggleCart
// Opens/closes the cart sidebar
// =============================================
function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  
  sidebar.classList.toggle('active');
  overlay.classList.toggle('active');
  
  // Load cart items when opening
  if (sidebar.classList.contains('active')) {
    loadCartItems();
  }
}

// =============================================
// FUNCTION: loadCartItems
// Fetches cart from backend and displays in sidebar
// =============================================
async function loadCartItems() {
  try {
    const response = await fetch(`${API_BASE}/cart`);
    const data = await response.json();
    
    const cartItemsDiv = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    
    if (data.cart && data.cart.length > 0) {
      // Show each cart item
      cartItemsDiv.innerHTML = data.cart.map(item => `
        <div class="cart-item">
          <img src="${item.product.image}" alt="${item.product.name}"/>
          <div class="cart-item-info">
            <div class="cart-item-name">${item.product.name}</div>
            <div class="cart-item-price">₹${item.product.price.toLocaleString('en-IN')}</div>
            <div class="cart-item-qty">Qty: ${item.quantity}</div>
          </div>
        </div>
      `).join('');
      
      // Show total and checkout button
      document.getElementById('cartTotal').textContent = data.total.toLocaleString('en-IN');
      cartFooter.style.display = 'block';
      
    } else {
      cartItemsDiv.innerHTML = '<p class="empty-cart">🛍️ Your cart is empty.<br/><small>Add some products!</small></p>';
      cartFooter.style.display = 'none';
    }

  } catch (error) {
    document.getElementById('cartItems').innerHTML = '<p class="empty-cart">Could not load cart.</p>';
  }
}

// =============================================
// FUNCTION: submitContact
// Sends contact form data to backend
// =============================================
async function submitContact() {
  // Get values from the form fields
  const name    = document.getElementById('contactName').value.trim();
  const email   = document.getElementById('contactEmail').value.trim();
  const message = document.getElementById('contactMessage').value.trim();
  
  const responseDiv = document.getElementById('formResponse');

  // Simple front-end validation before sending
  if (!name || !email || !message) {
    responseDiv.className = 'form-response error';
    responseDiv.textContent = '⚠️ Please fill in all fields.';
    return;
  }

  // Show "sending..." state
  responseDiv.className = 'form-response';
  responseDiv.style.display = 'block';
  responseDiv.textContent = '⏳ Sending...';

  try {
    // --- FETCH: POST to /api/contact ---
    // Sending the form data as JSON to our Node.js backend
    const response = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message })  // Package data as JSON
    });

    const data = await response.json();

    if (data.success) {
      // Show success message
      responseDiv.className = 'form-response success';
      responseDiv.textContent = `✅ ${data.message}`;
      
      // Clear the form
      document.getElementById('contactName').value = '';
      document.getElementById('contactEmail').value = '';
      document.getElementById('contactMessage').value = '';
    } else {
      responseDiv.className = 'form-response error';
      responseDiv.textContent = `❌ ${data.message}`;
    }

  } catch (error) {
    console.error('Contact form error:', error);
    responseDiv.className = 'form-response error';
    responseDiv.textContent = '⚠️ Server not reachable. Make sure Node.js is running.';
  }
}

// =============================================
// FUNCTION: showToast
// Shows a brief popup notification at the bottom
// =============================================
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  
  // Hide the toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}
