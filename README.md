<div align="center">
  <h1>OurShop — Full-Stack MERN E-Commerce Platform</h1>
  <p>A full-stack e-commerce web application built with React, Redux Toolkit, Node.js, Express, MongoDB, Cloudinary, and Razorpay.</p>
</div>

---

## Overview

**OurShop** is a complete MERN-stack online storefront featuring a responsive Navy & Orange UI (`#112238` / `#F45A0A` / `#F8F6F3`), interactive hero showcase carousel, product search and filtering, Redux-persisted shopping cart, JWT user authentication, Razorpay checkout with signature verification, and an admin dashboard for managing products, orders, users, and store analytics.

---

## Tech Stack

- **Frontend:** React 18 (`react-scripts`), React Router v6 (`react-router-dom`), Redux Toolkit (`@reduxjs/toolkit`, `react-redux`), Context API (`AuthContext`)
- **Backend:** Node.js, Express 5, Mongoose 9, JWT (`jsonwebtoken`), `bcryptjs`, `cors`, `dotenv`
- **Database:** MongoDB (Local or MongoDB Atlas)
- **Payments:** Razorpay (`razorpay`) with HMAC-SHA256 signature verification (plus a Student Bypass fallback for local testing without keys)
- **Media & Email:** Cloudinary + Multer for product image uploads; Nodemailer for welcome and order confirmation emails

---

## Architecture

```mermaid
flowchart TD
  U(["Customer / Admin"]) --> UI

  subgraph FE["Frontend - React 18"]
    UI("React UI Components") --> Router("React Router v6")
    Router --> Storefront("Customer Storefront")
    Router --> Admin("Admin Dashboard")
    Storefront --> Redux("Redux Toolkit")
    Storefront --> AuthCtx("AuthContext")
    Admin --> AuthCtx
    Redux <--> LS[("LocalStorage")]
  end

  Storefront --> API
  Admin --> API

  subgraph BE["Backend - Node.js + Express"]
    API("REST API") --> Routes("Express Routes")
    Routes --> MW("JWT Authentication & Admin Middleware")
    MW --> Ctrl("Controllers")
    Ctrl --> Models("Mongoose Models")
  end

  subgraph EXT["External Services"]
    RZP("Razorpay Payment Gateway")
    CLD("Cloudinary Image Storage")
    MAIL("Nodemailer Email Service")
  end

  Ctrl <--> RZP
  Ctrl --> CLD
  Ctrl --> MAIL

  subgraph DB["Database - MongoDB"]
    Mongo[("MongoDB Atlas / Local")]
    Mongo --- Orders("Orders")
    Mongo --- Users("Users")
    Mongo --- Products("Products")
    Mongo --- Reviews("Reviews")
  end

  Models --> Mongo
```

---

## Features

### Customer Storefront
- **Responsive Header & Mobile Sidebar:** Minimal top bar (`#F8F8F6`) with live search bar (`#F1F3F5`), cart count badge, and a slide-out sidebar drawer on smaller screens (`<= 960px`).
- **Hero Showcase Carousel:** 3-slide interactive banner on `/` and `/shop` with arrow navigation, pagination dots, and auto-rotation.
- **Product Discovery:** Featured products on Home (`/`), full catalog with name/category search on Shop (`/shop`), and detailed product view (`/product/:id`) with live stock status.
- **Cart & Checkout:** Persistent Redux cart backed by `localStorage`, quantity controls, Razorpay order creation & verification, and order confirmation screen (`/ordersuccess`).
- **User Accounts:** Registration, login, JWT-protected profile (`/profile`), and personal order history tracking (`Pending`, `Shipped`, `Delivered`).

### Admin Panel
- **Analytics Dashboard (`/admin`):** Live counts for Total Orders, Total Products, Total Users, and Total Revenue.
- **Product Management (`/admin/products`, `/admin/add-product`, `/admin/edit-product/:id`):** Create, edit, and delete products with Cloudinary image upload.
- **Order Management (`/admin/orders`):** View all customer orders and update fulfillment status.
- **User Directory (`/admin/users`):** Inspect registered users and roles.

---

## Project Structure

```text
OurShop/
├── backend/
│   ├── config/
│   │   ├── cloudinary.js         # Cloudinary configuration
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/              # Route handlers (auth, products, orders, payment, analytics)
│   ├── middleware/               # JWT protect & admin role guards
│   ├── models/                   # Mongoose schemas (User, Product, Order, Review)
│   ├── routes/                   # Express API routers
│   ├── uploads/                  # Temporary Multer upload storage
│   ├── utils/
│   │   └── sendEmail.js          # Nodemailer helper
│   ├── .env.example
│   ├── package.json
│   ├── seed.js                   # Seeds admin account + 12 sample products
│   └── server.js                 # Express server entry point
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   ├── OurShopLogo.png
│   │   ├── hero-headphones.jpg
│   │   ├── hero-watch.jpg
│   │   └── hero-backpack.jpg
│   ├── src/
│   │   ├── admin/                # AdminDashboard, AddProduct, EditProduct, AdminProducts, AdminOrders, AdminUsers
│   │   ├── components/           # Navbar, Footer, HeroCarousel, ProductCard
│   │   ├── context/              # AuthContext
│   │   ├── pages/                # Home, Shop, ProductDetail, Cart, Checkout, Profile, Login, Register, OrderSuccess, About, ReturnPolicy, Disclaimer
│   │   ├── redux/                # Redux store & cartSlice
│   │   ├── styles/               # global.css, navbar.css, product.css, cart.css, auth.css
│   │   ├── App.jsx
│   │   └── index.js
│   └── package.json
├── OurShop_Postman_Collection.json
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**
- **MongoDB** (local instance or a MongoDB Atlas connection string)
- Optional for full integrations: **Razorpay** test keys, **Cloudinary** credentials, and a **Gmail App Password** for Nodemailer

### 1. Install Dependencies

From the project root directory:

```bash
npm run install-all
```

### 2. Configure Environment Variables

Create `backend/.env` (you can copy `backend/.env.example`) and fill in your values:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/ourshop
JWT_SECRET=your_jwt_secret_key

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password

FRONTEND_URL=http://localhost:3000
```

> **Note:** `backend/utils/sendEmail.js` reads `EMAIL_USER` and `EMAIL_PASS`. If Razorpay keys are left unconfigured, Checkout offers a **Student Bypass Mode** to place test orders without a live gateway call.

### 3. Seed Sample Data

Populate MongoDB with 12 sample products and an admin user:

```bash
npm run seed
```

> **Warning:** `backend/seed.js` clears existing `User` and `Product` documents before inserting sample data.
> **Default Seed Admin:** `admin@ourshop.com` / `password123`

### 4. Run the Application Locally

Start both the backend (`http://localhost:5000`) and frontend (`http://localhost:3000`) concurrently from the root folder:

```bash
npm run dev
```

Or run them in separate terminals:

```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm run dev
```

> **Windows Tip:** Avoid placing the project inside a directory path containing `&` (e.g., `Engineering & Technology`), as Windows `cmd.exe` `.cmd` shims (`concurrently`, `nodemon`, `react-scripts`) split on unquoted `&` characters. If your folder path contains `&`, either move the project to a path without `&` or invoke the `.js` binaries directly with `node`.

---

## Available Root Scripts

| Script | Description |
| :--- | :--- |
| `npm run install-all` | Installs dependencies in root, `backend/`, and `frontend/` |
| `npm run dev` | Runs backend (`nodemon`) and frontend (`react-scripts`) concurrently |
| `npm run start:backend` | Starts only the backend in development mode |
| `npm run start:frontend` | Starts only the React development server |
| `npm run seed` | Seeds the database using `backend/seed.js` |
| `npm run build` | Installs frontend dependencies and creates `frontend/build` |
| `npm start` | Starts the Express production server (`node backend/server.js`) |

---

## API Reference

The frontend proxies `/api/*` requests to `http://localhost:5000` in development.

| Module | Method & Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| **Auth** | `POST /api/auth/register` | Public | Register a new user and return JWT |
| **Auth** | `POST /api/auth/login` | Public | Authenticate user and return JWT |
| **Auth** | `GET /api/auth/users` | Admin | List all users (without passwords) |
| **Products** | `GET /api/products` | Public | Fetch all products |
| **Products** | `GET /api/products/:id` | Public | Fetch a single product by ID |
| **Products** | `POST /api/products` | Admin | Create product (supports `multipart/form-data` image) |
| **Products** | `PUT /api/products/:id` | Admin | Update product details / image |
| **Products** | `DELETE /api/products/:id` | Admin | Delete a product |
| **Orders** | `POST /api/orders` | Private | Create an order for the logged-in user |
| **Orders** | `GET /api/orders/myorders` | Private | Get orders belonging to the logged-in user |
| **Orders** | `GET /api/orders` | Admin | List all orders |
| **Orders** | `PUT /api/orders/:id/status` | Admin | Update order status (`Pending`, `Shipped`, `Delivered`) |
| **Payment** | `POST /api/payment/order` | Public | Create a Razorpay order (amount in INR) |
| **Payment** | `POST /api/payment/verify` | Public | Verify Razorpay payment HMAC signature |
| **Analytics** | `GET /api/analytics` | Admin | Fetch order, product, user, and revenue totals |

You can import **`OurShop_Postman_Collection.json`** directly into Postman to test all endpoints.

---

## Production Deployment

When `NODE_ENV=production` is set, [backend/server.js](backend/server.js) automatically serves the compiled static files from `frontend/build`:

- **Build Command:** `npm run install-all && npm run build`
- **Start Command:** `npm start`
- **Required Env Vars:** Set `NODE_ENV=production`, `MONGO_URI`, `JWT_SECRET`, `FRONTEND_URL`, plus Cloudinary, Razorpay, and email credentials in your hosting provider's dashboard.

---

## Author

**Vivek Saw**
