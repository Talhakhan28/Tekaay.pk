

# Tekaay.pk

A **full-stack footwear e-commerce platform** built with the **MERN stack** and deployed using **Docker, Nginx, and AWS EC2**.

This project demonstrates a **production-style containerized deployment architecture**, making it suitable for **DevOps learning and portfolio projects**.

---

# Application Preview

<img width="1890" height="927" alt="image" src="https://github.com/user-attachments/assets/73b197c2-f758-4d7f-a73e-9734291d8ed5" />

<img width="1889" height="939" alt="image" src="https://github.com/user-attachments/assets/286f7f00-dd07-42a9-86d9-49ce1cb69b99" />

---

# Overview

Tekaay.pk is a **full-stack footwear e-commerce application** that supports:

* User registration & login (JWT authentication)
* Role-based access control (`user`, `admin`)
* Product browsing, searching, and category filtering
* Shopping cart management
* Checkout and order placement
* Admin product management
* Admin order tracking and management

---

# Tech Stack

## Frontend

* React 19
* Vite
* Tailwind CSS v4
* React Router DOM
* Axios
* Framer Motion
* React Hot Toast

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication (`jsonwebtoken`)
* Password hashing (`bcryptjs`)
* Image uploads (`multer`)
* Environment variables (`dotenv`)
* CORS

---

# DevOps & Deployment

This project is **containerized and deployed using modern DevOps tools**.

## Infrastructure

* Docker
* Docker Compose
* Nginx Reverse Proxy
* AWS EC2

## Architecture

```
Internet
   │
   ▼
Nginx (Reverse Proxy)
   │
   ├── React Frontend Container
   │
   └── Node.js Backend Container
           │
           ▼
        MongoDB Container
```

## Docker Features

* Multi-container architecture
* Dedicated Docker network
* Persistent MongoDB volume
* Reverse proxy using Nginx
* Containerized frontend build with Vite

---

# Project Structure

```
Tekaay.pk
│
├── Backend
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── uploads
│   ├── app.js
│   └── .env
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── nginx
│   └── default.conf
│
├── docker-compose.yml
│
└── README.md
```

---

# Environment Variables

Create:

```
Backend/.env
```

Example:

```
PORT=5000
MONGO_URI=mongodb://mongodb:27017/tekaay
JWT_SECRET=your_super_secret_key
ADMIN_EMAILS=admin@tekaay.pk
```

### ADMIN_EMAILS

Comma-separated list of admin users:

```
ADMIN_EMAILS=admin@tekaay.pk,owner@tekaay.pk
```

Default admin password:

```
admin123
```

---

# Running the Project (Local Development)

## 1 Clone Repository

```
git clone https://github.com/Talhakhan28/Tekaay.pk.git
cd Tekaay.pk
```

---

## 2 Install Dependencies

### Backend

```
cd Backend
npm install
```

### Frontend

```
cd ../frontend
npm install
```

---

## 3 Start Backend

```
cd Backend
node app.js
```

Backend runs on:

```
http://localhost:5000
```

---

## 4 Start Frontend

```
cd frontend
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# Running With Docker (Recommended)

Build and start containers:

```
docker compose up -d --build
```

Services started:

* MongoDB
* Backend API
* React frontend
* Nginx reverse proxy

Access application:

```
http://localhost
```

---

# API Overview

## Authentication

```
POST /api/auth/register
POST /api/auth/login
GET /api/protected
```

---

## Products

```
GET /api/products
GET /api/products/search
GET /api/products/category/:category
GET /api/products/:id
POST /api/products
PUT /api/products/:id
DELETE /api/products/:id
```

(Admin access required for create/update/delete)

---

## Upload

```
POST /api/upload
```

(Admin only)

---

## Cart

```
GET /api/cart
POST /api/cart
DELETE /api/cart/:id
```

---

## Orders

```
POST /api/orders
GET /api/orders
GET /api/orders/all
```

---

# Admin Workflow

1 Add admin email to `.env`

```
ADMIN_EMAILS=admin@tekaay.pk
```

2 Restart backend

3 Login using admin email

4 Admin panel appears with:

* Product creation
* Product editing
* Product deletion
* All orders dashboard

---

# UI/UX Highlights

* Dark premium UI theme
* Responsive layout
* Smooth animations (Framer Motion)
* Clean notification system
* Mobile friendly design

---

# Future Enhancements

* Online payment gateway integration
* Shipment tracking
* Inventory management
* Admin order status updates
* Product reviews and ratings

