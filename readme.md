# Full-Stack E-Commerce Application (MERN)

Welcome to the Full-Stack E-Commerce Application built using the MERN stack: **MongoDB, Express.js, React.js, and Node.js**. This project provides a comprehensive platform for online shopping, featuring user authentication, a shopping cart, a wishlist, and orders.

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)

## Features

- **User Authentication**: Secure registration and login system.
- **Wishlist**: Users can save products for later.
- **Shopping Cart**: Users can add products to their cart and manage quantities.
- **Order Management**: Users can place cash-on-delivery orders and see their order history.
- **Responsive Design**: Optimized for both desktop and mobile devices.

## Technologies Used

- **Frontend**: React.js, React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JSON Web Tokens (JWT)
- **Styling**: CSS

## Getting Started

To run this project locally, follow these steps:

1. **Clone the repository**

   ```bash
   git clone https://github.com/itzshubu/full-stack-ecommerce-MERN.git
   cd full-stack-ecommerce-MERN
   ```

2. **Start the backend.** Copy `backend/.env.example` to `backend/.env` and fill in your values first.

   ```bash
   cd backend
   npm install
   npm start
   ```

3. **Start the frontend.** `VITE_API_URL` in `frontend/.env` must point to the backend.

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## API Endpoints

| Method | Path | Login needed | Purpose |
| --- | --- | --- | --- |
| GET | `/products` | No | List products |
| POST | `/send-otp` | No | Email a signup code |
| POST | `/signup` | No | Create an account with the code |
| POST | `/login`, `/logout` | No | Start or end a session |
| GET | `/user/me` | Yes | Current user |
| GET | `/user/cart` | Yes | Cart |
| POST | `/user/cart/add` | Yes | Add to cart |
| PATCH, DELETE | `/user/cart/:productId` | Yes | Change quantity or remove |
| GET | `/user/wishlist` | Yes | Wishlist |
| PUT, DELETE | `/user/wishlist/:productId` | Yes | Add to or remove from wishlist |
| GET, POST | `/user/orders` | Yes | List orders, place an order (cash on delivery) |
