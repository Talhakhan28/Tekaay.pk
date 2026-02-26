# Tekaay.pk
<img width="1890" height="927" alt="image" src="https://github.com/user-attachments/assets/73b197c2-f758-4d7f-a73e-9734291d8ed5" />
<img width="1889" height="939" alt="image" src="https://github.com/user-attachments/assets/286f7f00-dd07-42a9-86d9-49ce1cb69b99" />

A full-stack e-commerce web application for footwear, built with a React frontend and Node.js/Express backend.

## Overview

Tekaay.pk supports:
- User registration and login with JWT authentication
- Role-based access (`user` and `admin`)
- Product browsing, searching, category filtering, and details pages
- Cart management and order placement
- Checkout with address and contact details
- Admin-only product creation, editing, deletion, and image upload
- Admin order management (view all user orders with shipping/contact details)

## Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS v4
- React Router DOM
- Axios
- Framer Motion
- React Hot Toast

### Backend
- Node.js
- Express
- MongoDB + Mongoose
- JWT (`jsonwebtoken`)
- `bcryptjs` for password hashing
- `multer` for image uploads
- `cors`, `dotenv`

## Key Features

### Authentication & Authorization
- Register and login with email/password
- Password hashing with bcrypt
- JWT-protected APIs
- Role-aware UI and API behavior
- Admin assignment via environment variable (`ADMIN_EMAILS`)

### User Features
- Browse latest products
- Search products by name
- Filter by category
- View product details
- Add products to cart
- Checkout with:
  - Delivery address
  - Contact number
- Place orders and track status (`Ordered, delivery in progress`)
- View personal order history

### Admin Features
- Add products (with image upload)
- Create products under existing or new categories
- Edit product details
- Delete products
- View all user orders, including:
  - Username
  - Email
  - Address
  - Contact number
  - Ordered items
  - Order status

## Project Structure

```text
Teekay.Pk/
|-- Backend/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- uploads/
|   |-- app.js
|   `-- .env
`-- frontend/
    |-- src/
    |   |-- components/
    |   |-- pages/
    |   |-- services/
    |   |-- App.jsx
    |   `-- main.jsx
    `-- package.json
```

## Environment Variables

Create `Backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/tekaay
JWT_SECRET=your_super_secret_key
ADMIN_EMAILS=admin@tekaay.pk
```

### `ADMIN_EMAILS`
- Comma-separated list of admin emails
- Example: `ADMIN_EMAILS=admin@tekaay.pk,owner@tekaay.pk`
- Password= admin123
- If a user logs in with an email in this list, the account is treated as admin

## Getting Started

### 1. Clone repository

```bash
git clone <your-repo-url>
cd Teekay.Pk
```

### 2. Install dependencies

#### Backend

```bash
cd Backend
npm install
```

#### Frontend

```bash
cd ../frontend
npm install
```

### 3. Run the app

#### Start backend

```bash
cd Backend
node app.js
```

#### Start frontend

```bash
cd frontend
npm run dev
```

Frontend runs on Vite default (usually `http://localhost:5173`) and backend on `http://localhost:5000`.

## API Summary

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/protected` (token required)

### Products
- `GET /api/products`
- `GET /api/products/search?keyword=...`
- `GET /api/products/category/:category`
- `GET /api/products/:id`
- `POST /api/products` (admin only)
- `PUT /api/products/:id` (admin only)
- `DELETE /api/products/:id` (admin only)

### Upload
- `POST /api/upload` (admin only)

### Cart
- `GET /api/cart`
- `POST /api/cart`
- `DELETE /api/cart/:id`

### Orders
- `POST /api/orders` (requires address + contact)
- `GET /api/orders` (current user)
- `GET /api/orders/all` (admin only)

## Admin Workflow

1. Add admin email to `Backend/.env` under `ADMIN_EMAILS`
2. Restart backend
3. Login using that admin email
4. Admin navigation appears:
- Add Product
- Product Edit/Delete controls
- All Orders view

## UI/UX Notes

- Premium dark theme with gradient and glass effects
- Responsive layout for desktop and mobile
- Clean status toasts (no emoji messages)

## Future Enhancements

- Payment gateway integration
- Real shipment tracking statuses
- Inventory management
- Order status update actions for admin
- Product reviews and ratings

## License

This project is currently unlicensed. Add a license file (for example MIT) before public distribution.
