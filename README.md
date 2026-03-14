# 🌸 Lumière Beauty - Cosmetic Website

A beginner-friendly cosmetic website with **HTML/CSS/JS frontend** and **Node.js backend**.

---

## 📁 Project Structure

```
cosmetic-website/
│
├── server.js           ← Backend (Node.js) - The brain of the app
├── package.json        ← Lists the packages our backend needs
│
└── public/             ← Frontend files (served to the browser)
    ├── index.html      ← The webpage structure
    ├── style.css       ← All the visual styling
    └── app.js          ← Browser JavaScript (calls the backend)
```

---

## 🚀 How to Run

### Step 1: Install Node.js
Download from https://nodejs.org (choose LTS version)

### Step 2: Install Dependencies
Open your terminal in the project folder and run:
```bash
npm install
```
This installs Express, CORS, and Body-Parser packages.

### Step 3: Start the Server
```bash
node server.js
```

### Step 4: Open the Website
Open your browser and go to:
```
http://localhost:3000
```

---

## 🧠 How It Works (For Beginners)

### Frontend (What the user sees)
- **index.html** – Creates the structure (navbar, products, contact form)
- **style.css** – Makes it look beautiful (colors, fonts, layout)
- **app.js** – Makes it interactive (fetches products, handles cart)

### Backend (What runs on the server)
- **server.js** – Node.js server that:
  - Serves the HTML page when you visit `localhost:3000`
  - Provides products via `GET /api/products`
  - Accepts cart additions via `POST /api/cart`
  - Accepts contact messages via `POST /api/contact`

### How Frontend & Backend Talk
The frontend uses `fetch()` in JavaScript to call backend API endpoints:
```javascript
// Get all products
fetch('http://localhost:3000/api/products')

// Add item to cart
fetch('http://localhost:3000/api/cart', {
  method: 'POST',
  body: JSON.stringify({ productId: 1 })
})
```

---

## 🔌 API Endpoints

| Method | URL                        | What it does              |
|--------|----------------------------|---------------------------|
| GET    | /api/products              | Get all products          |
| GET    | /api/products?category=xxx | Filter by category        |
| GET    | /api/products/:id          | Get one product           |
| POST   | /api/cart                  | Add item to cart          |
| GET    | /api/cart                  | View cart                 |
| POST   | /api/contact               | Submit contact form       |

---

## ✨ Features
- 🛍️ Product listing with category filters
- 🛒 Add to cart with live cart sidebar
- 📬 Contact form that sends data to Node.js
- 📱 Mobile responsive design
- 🌸 Beautiful rose/cream color theme

---

Happy coding! 🎉
