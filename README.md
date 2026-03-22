# 🍽️ KANteen — Canteen Pre-Order System

A full-stack MERN (MongoDB, Express, React, Node.js) application for canteen pre-ordering. Students can browse the menu, add items to cart, place orders, and track their status in real-time. Canteen owners manage orders and menu items from a dedicated dashboard.

## Features

### Student Interface
- 🔐 **Authentication** — Register / Login with JWT
- 📋 **Menu Dashboard** — Browse available items with images and prices
- 🛒 **Cart** — Add items, adjust quantities, place orders
- 📦 **Order Tracking** — Auto-updating status (polls every 5s) with toast notifications
- 🎫 **Pickup Code** — Unique 8-character code for each order

### Canteen Owner Interface
- 🗂️ **Live Order Queue** — View all orders sorted oldest-first, auto-refreshes every 10s
- ⏩ **Status Progression** — One-click buttons: Pending → Preparing → Ready → Picked Up
- 📋 **Menu Management** — Table with availability toggle switches, add/edit/delete items

---

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 19, Vite, Tailwind CSS v4     |
| Backend    | Node.js, Express 5                  |
| Database   | MongoDB with Mongoose 9             |
| Auth       | JWT (jsonwebtoken + bcryptjs)       |

---

## Prerequisites

- **Node.js** v18+ — [Download](https://nodejs.org/)
- **MongoDB** — Running locally on `localhost:27017`, or a MongoDB Atlas URI

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/KANteen.git
cd KANteen
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/kanteen
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
```

### 3. Setup Frontend

```bash
cd ../frontend
npm install
```

### 4. Start Both Servers

Open **two terminals** and run:

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```
> Backend starts at `http://localhost:5000`

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```
> Frontend starts at `http://localhost:5173`

### 5. Open the App

Navigate to **http://localhost:5173** in your browser.

---

## Project Structure

```
KANteen/
├── backend/
│   ├── config/db.js           # MongoDB connection
│   ├── controllers/           # Route handlers
│   │   ├── authController.js
│   │   ├── menuController.js
│   │   └── orderController.js
│   ├── middleware/
│   │   ├── auth.js            # JWT verification
│   │   └── role.js            # Role-based access
│   ├── models/
│   │   ├── User.js
│   │   ├── MenuItem.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── menu.js
│   │   └── orders.js
│   ├── server.js
│   └── .env
│
└── frontend/
    └── src/
        ├── services/api.js           # Axios + JWT interceptor
        ├── context/
        │   ├── AuthContext.jsx        # Auth state management
        │   └── CartContext.jsx        # Cart state management
        ├── components/
        │   ├── Navbar.jsx             # Role-aware navigation
        │   ├── Cart.jsx               # Slide-in cart drawer
        │   └── OrderModal.jsx         # Order confirmation
        ├── pages/
        │   ├── LoginPage.jsx          # Login / Register
        │   ├── MenuPage.jsx           # Student menu grid
        │   ├── MyOrdersPage.jsx       # Student order tracking
        │   └── OwnerDashboard.jsx     # Owner order queue + menu mgmt
        ├── App.jsx                    # Routing
        ├── main.jsx
        └── index.css                  # Tailwind v4 + theme
```

---

## API Endpoints

| Method  | Endpoint                       | Access        | Description                     |
|---------|--------------------------------|---------------|---------------------------------|
| POST    | `/api/auth/register`           | Public        | Register a new user             |
| POST    | `/api/auth/login`              | Public        | Login and receive JWT           |
| GET     | `/api/menu`                    | Public        | Get available menu items        |
| GET     | `/api/menu/all`                | Owner         | Get all items (incl. unavailable) |
| POST    | `/api/menu`                    | Owner         | Create a new menu item          |
| PUT     | `/api/menu/:id`                | Owner         | Update a menu item              |
| DELETE  | `/api/menu/:id`                | Owner         | Delete a menu item              |
| PATCH   | `/api/menu/:id/availability`   | Owner         | Toggle item availability        |
| POST    | `/api/orders`                  | Student       | Place an order                  |
| GET     | `/api/orders/my-orders`        | Student       | Get own orders                  |
| GET     | `/api/orders/all`              | Owner         | Get all active orders           |
| PATCH   | `/api/orders/:id/status`       | Owner         | Update order status             |
