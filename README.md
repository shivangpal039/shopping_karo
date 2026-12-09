# Shopping Karo — Full-Stack Multi-Vendor E-Commerce Platform

![Status](https://img.shields.io/badge/Status-Work%20in%20Progress-yellow)
![Stack](https://img.shields.io/badge/Stack-MERN-blue)
![Styling](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC)
![Payments](https://img.shields.io/badge/Payments-Razorpay-02042B)
![API Testing](https://img.shields.io/badge/Tested%20With-Postman-FF6C37)

> **Note:** This project is currently **under active development**. Core multi-role workflows, authentication, cart/wishlist management, and Razorpay payment integration are functional, while additional features and UI refinements are actively being built.

---

## Overview

**Shopping Karo** is a full-stack multi-vendor e-commerce web application built using the **MERN stack** (**MongoDB, Express.js, React.js, Node.js**) and **Tailwind CSS**. Designed to replicate end-to-end marketplace operations, the platform connects **Customers**, **Sellers**, and **Delivery Partners**—each equipped with dedicated role-based dashboards and workflows.

---

## Key Features

### Customer Experience
* **Product Discovery:** Browse available catalog items across categories with responsive product cards.
* **Shopping Cart:** Add items to cart, update quantities, and calculate order totals dynamically.
* **Personalized Wishlist:** Save products to a wishlist for future purchases.
* **Online Checkout:** Complete order payments securely using the **Razorpay Payment Gateway**.

### Seller Admin Panel
* **Inventory & Product Management:** Add new products for sale with pricing, descriptions, and stock details.
* **Order Monitoring:** Track incoming customer orders associated with seller listings.

### Delivery Partner Admin Panel
* **Delivery Selection:** View available orders ready for dispatch and claim deliveries.
* **Fulfillment Workflow:** Manage assigned deliveries and update delivery progress through completion.

### Authentication & Backend Security
* **Role-Based Access Control (RBAC):** Separate protected dashboards and API routes for Customers, Sellers, and Delivery Partners.
* **Password Encryption:** User credentials hashed securely using **bcrypt**.
* **Cookie-Based Sessions:** Authentication tokens managed via HTTP cookies using **cookie-parser**.
* **API Verification:** Backend endpoints tested and validated across role workflows using **Postman**.

---

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Frontend** | React.js, Tailwind CSS, JavaScript (ES6+), HTML5, CSS3 |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose ODM) |
| **Authentication & Security** | bcrypt, cookie-parser |
| **Payment Gateway** | Razorpay API |
| **API Testing** | Postman |

---

## Project Structure

```text
shopping_karo/
├── client/                     # React.js + Tailwind CSS Frontend
│   ├── public/
│   └── src/
│       ├── components/         # Reusable UI components (Navbar, ProductCard, etc.)
│       ├── pages/              # Customer, Seller, and Delivery Partner dashboards
│       ├── context/            # Auth, Cart, and Wishlist state management
│       └── App.jsx
├── server/                     # Node.js + Express.js Backend
│   ├── config/                 # MongoDB connection setup
│   ├── controllers/            # Business logic for auth, products, cart, orders, delivery
│   ├── middlewares/            # Role verification & cookie authentication
│   ├── models/                 # Mongoose schemas (User, Product, Order, Cart, Wishlist)
│   ├── routes/                 # REST API route definitions
│   └── server.js               # Entry point
└── README.md
