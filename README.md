# Falcon Shop

A full stack e-commerce web application for an online clothing store, built with **React (Vite)** on the frontend and **Node.js, Express, and MongoDB** on the backend.

**Live Demo:** [falcon-store.vercel.app](https://falcon-store.vercel.app/)

## Features

- User authentication with login and signup pages and protected routes
- Product catalog with shop and product detail pages
- Shopping cart, checkout, and favorites
- Admin dashboard for managing products and orders
- REST API with separate routes, controllers, models, and middleware for authentication, products, orders, and admin operations
- Responsive interface designed for desktop and mobile devices

## Tech Stack

**Frontend:** React.js, Vite, JavaScript, HTML5, CSS3

**Backend:** Node.js, Express.js, RESTful APIs

**Database:** MongoDB

**Tools:** Git, GitHub

## Project Structure

```text
Falcon-Shop/
├── Front/                 # React + Vite frontend
│   └── src/
│       ├── Components/    # Reusable UI components
│       ├── Context/       # Application state/context
│       ├── Hooks/         # Custom React hooks
│       ├── Pages/         # Home, Shop, Cart, Checkout, Admin, Auth pages
│       └── Routes/        # Protected route handling
└── BackEnd/
    └── Store-API/         # Node.js + Express API
        ├── controllers/   # Auth, product, order, and admin logic
        ├── middleware/    # Authentication and admin middleware
        ├── models/        # User, Product, and Order models
        ├── routes/        # Auth, product, order, and admin routes
        └── server.js      # API entry point
```

## Getting Started

### Backend

```bash
cd BackEnd/Store-API
npm install
```

Create a `.env` file with your MongoDB connection string and authentication secret, then start the server:

```bash
node server.js
```

### Frontend

```bash
cd Front
npm install
npm run dev
```

## Author

**Karim Abd-ellatif Sayed** — Full Stack Developer, Cairo, Egypt

- LinkedIn: [linkedin.com/in/karim-elmasrey](https://www.linkedin.com/in/karim-elmasrey)
- Email: workkarim35@gmail.com
