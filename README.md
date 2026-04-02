# ⚡ TechShop — Angular + ASP.NET Core 8

An electronics shopping cart app built for MCP automation testing.

---

## 📁 Project Structure

```
shop-app/
├── ShopApi/           ← ASP.NET Core 8 backend (API)
├── shop-client/       ← Angular 17 frontend
├── Dockerfile         ← For cloud deployment
└── README.md
```

---

## 🚀 Running Locally

### Step 1 — Start the Backend
```bash
cd ShopApi
dotnet run
```
API will run at: http://localhost:5000

### Step 2 — Start the Frontend (new terminal)
```bash
cd shop-client
npm install
npm start
```
App will open at: http://localhost:4200

---

## ☁️ Deploy to Render (Free Cloud)

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/AbdAlrhmanAliNaghwai/angular-shop-app.git
git push -u origin main
```

### Step 2 — Create a Web Service on Render
1. Go to https://render.com and log in
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repo **angular-shop-app**
4. Fill in these settings:
   - **Name:** techshop
   - **Runtime:** Docker
   - **Branch:** main
5. Click **"Create Web Service"**

Render will build and deploy automatically. You'll get a public URL like:
`https://techshop.onrender.com`

---

## 🧪 API Endpoints (for MCP Testing)

| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/products | Get all products |
| GET | /api/products?category=Phones | Filter by category |
| GET | /api/products/{id} | Get single product |
| GET | /api/cart | Get cart items |
| POST | /api/cart | Add item to cart |
| DELETE | /api/cart/{id} | Remove item from cart |
| DELETE | /api/cart | Clear entire cart |

---

## 🔑 Element IDs for MCP Automation

| Element | ID |
|---|---|
| Nav: Products link | `nav-products` |
| Nav: Cart link | `nav-cart` |
| Cart item count badge | `cart-count` |
| Products grid | `products-grid` |
| Add to cart button | `add-to-cart-{productId}` |
| Product card | `product-{productId}` |
| Cart items list | `cart-items-list` |
| Remove item button | `remove-item-{cartItemId}` |
| Cart total | `cart-total` |
| Checkout button | `btn-checkout` |
| Clear cart button | `btn-clear-cart` |
| Empty cart message | `empty-cart` |
| Toast notification | `toast-message` |
