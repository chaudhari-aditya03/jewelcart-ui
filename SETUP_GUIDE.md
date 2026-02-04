# 🎉 LuxeAura Jewelry - Full Stack E-Commerce Platform

Complete full-stack jewelry e-commerce website with React frontend and Node.js + Express + MySQL backend.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [Admin Panel](#admin-panel)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)

## ✨ Features

### Customer Features
- ✅ User Registration & Login with JWT Authentication
- ✅ Browse Products with Advanced Filters
- ✅ Product Search & Categories
- ✅ Shopping Cart (Persistent for logged-in users)
- ✅ Secure Checkout Process
- ✅ Order History & Tracking
- ✅ Order Cancellation
- ✅ Payment Integration (Stripe)
- ✅ Responsive Design (Mobile, Tablet, Desktop)

### Admin Features
- ✅ Admin Dashboard with Statistics
- ✅ Product Management (Create, Read, Update, Delete)
- ✅ Order Management & Status Updates
- ✅ User Management
- ✅ Inventory Management
- ✅ Sales Analytics
- ✅ Payment Status Management

### Security Features
- ✅ JWT Token Authentication
- ✅ Password Hashing (bcrypt)
- ✅ Role-based Access Control
- ✅ API Rate Limiting
- ✅ CORS Protection
- ✅ Helmet Security Headers
- ✅ SQL Injection Prevention

## 🛠 Tech Stack

### Frontend
- **Framework**: React 19.2.0
- **Routing**: React Router DOM 7.13.0
- **Styling**: Tailwind CSS 4.1.18
- **Icons**: React Icons 5.5.0
- **Build Tool**: Vite 7.2.4

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js 4.18.2
- **Database**: MySQL 8.0+
- **Authentication**: JWT (jsonwebtoken 9.0.2)
- **Password**: bcryptjs 2.4.3
- **Validation**: express-validator 7.0.1
- **Payment**: Stripe 14.7.0
- **Security**: helmet, cors, rate-limit

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MySQL** (v5.7 or higher) - [Download](https://dev.mysql.com/downloads/)
- **npm** or **yarn** - Comes with Node.js
- **Git** (optional) - For cloning the repository

## 🚀 Installation

### 1. Clone or Navigate to the Project

```bash
cd d:\clientsProjects\jwelery-app
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### 4. Configure Environment Variables

#### Frontend (.env)
Already created at the root level with:
```env
VITE_API_URL=http://localhost:5000/api
```

#### Backend (backend/.env)
Already created with default values. **Important**: Update these values:

```env
# Database Configuration - UPDATE THESE
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE
DB_NAME=jewelry_shop

# JWT Secret - CHANGE IN PRODUCTION
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Stripe Keys (Optional - for payment processing)
STRIPE_SECRET_KEY=your_stripe_secret_key
```

## 🗄️ Database Setup

### Step 1: Ensure MySQL is Running

Make sure MySQL server is running on your machine.

**Windows:**
```powershell
# Check if MySQL is running
Get-Service MySQL*

# Start MySQL if not running
Start-Service MySQL80  # Or your MySQL service name
```

### Step 2: Update Database Password

Edit `backend/.env` and set your MySQL root password:
```env
DB_PASSWORD=your_actual_mysql_password
```

### Step 3: Run Database Setup Script

```powershell
cd backend
npm run setup-db
```

This script will:
- ✅ Create the `jewelry_shop` database
- ✅ Create all necessary tables
- ✅ Insert 12 sample products
- ✅ Create a default admin user

**Default Admin Credentials:**
- **Email**: `admin@luxeaura.com`
- **Password**: `Admin@123456`

⚠️ **IMPORTANT**: Change the admin password after first login!

## 🎯 Running the Application

### Option 1: Run Frontend and Backend Separately

#### Terminal 1 - Backend Server:
```powershell
cd backend
npm run dev
```
Backend will run on: `http://localhost:5000`

#### Terminal 2 - Frontend Development Server:
```powershell
npm run dev
```
Frontend will run on: `http://localhost:5173`

### Option 2: Production Build

#### Build Frontend:
```powershell
npm run build
npm run preview
```

#### Run Backend in Production:
```powershell
cd backend
npm start
```

## 🎨 Accessing the Application

### Customer Portal
Open your browser and navigate to:
```
http://localhost:5173
```

**Test Customer Account:**
- Register a new account OR
- Use the registration form to create your account

### Admin Panel
1. Login with admin credentials:
   - Email: `admin@luxeaura.com`
   - Password: `Admin@123456`

2. You'll be redirected to the dashboard at `/dashboard`

## 🔐 Admin Panel Features

After logging in as admin, you can:

1. **Dashboard** (`/dashboard`)
   - View total revenue
   - See order statistics
   - Monitor low stock products
   - Track monthly sales
   - View top-selling products

2. **Manage Products**
   - Add new products
   - Edit existing products
   - Update prices and stock
   - Toggle product visibility
   - Upload product images

3. **Manage Orders**
   - View all orders
   - Update order status (Pending, Processing, Shipped, Delivered)
   - Update payment status
   - Filter orders by status

4. **Manage Users**
   - View all registered users
   - Activate/Deactivate accounts
   - View user details

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Profile
```http
GET /api/auth/profile
Authorization: Bearer YOUR_JWT_TOKEN
```

### Product Endpoints

#### Get All Products
```http
GET /api/products?category=Rings&minPrice=500&maxPrice=2000&page=1&limit=12
```

#### Get Single Product
```http
GET /api/products/:id
```

#### Create Product (Admin)
```http
POST /api/products
Authorization: Bearer ADMIN_JWT_TOKEN
Content-Type: application/json

{
  "name": "Diamond Ring",
  "price": 1999.99,
  "category": "Rings",
  "metal": "Gold-Plated",
  "description": "Beautiful diamond ring",
  "stock_quantity": 50,
  "image_url": "https://example.com/image.jpg"
}
```

### Cart Endpoints

#### Get Cart
```http
GET /api/cart
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Add to Cart
```http
POST /api/cart
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "product_id": 1,
  "quantity": 2
}
```

### Order Endpoints

#### Create Order
```http
POST /api/orders
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "shipping_address": {
    "full_name": "John Doe",
    "phone": "1234567890",
    "address_line1": "123 Main St",
    "city": "New York",
    "state": "NY",
    "postal_code": "10001"
  },
  "payment_method": "COD"
}
```

#### Get User Orders
```http
GET /api/orders
Authorization: Bearer YOUR_JWT_TOKEN
```

### Admin Endpoints

#### Dashboard Statistics
```http
GET /api/admin/stats
Authorization: Bearer ADMIN_JWT_TOKEN
```

#### Get All Orders (Admin)
```http
GET /api/admin/orders/all?page=1&limit=20
Authorization: Bearer ADMIN_JWT_TOKEN
```

## 📁 Project Structure

```
jwelery-app/
├── backend/
│   ├── config/
│   │   └── database.js          # MySQL connection pool
│   ├── database/
│   │   └── schema.sql            # Database schema & sample data
│   ├── middleware/
│   │   ├── auth.js               # JWT authentication
│   │   ├── validator.js          # Input validation
│   │   └── errorHandler.js       # Error handling
│   ├── routes/
│   │   ├── auth.js               # Authentication routes
│   │   ├── products.js           # Product CRUD routes
│   │   ├── cart.js               # Cart management routes
│   │   ├── orders.js             # Order management routes
│   │   ├── payment.js            # Payment integration
│   │   └── admin.js              # Admin panel routes
│   ├── scripts/
│   │   └── setupDatabase.js      # Database setup script
│   ├── .env                      # Environment variables
│   ├── .env.example              # Environment template
│   ├── server.js                 # Express server
│   ├── package.json              # Backend dependencies
│   └── README.md                 # Backend documentation
├── src/
│   ├── api/
│   │   └── index.js              # API service layer
│   ├── components/               # React components
│   ├── context/
│   │   ├── AuthContext.jsx       # Authentication context
│   │   └── CartContext.jsx       # Cart context
│   ├── pages/                    # Page components
│   ├── App.jsx                   # Main App component
│   └── main.jsx                  # React entry point
├── public/                       # Static assets
├── .env                          # Frontend environment variables
├── package.json                  # Frontend dependencies
├── vite.config.js                # Vite configuration
├── tailwind.config.js            # Tailwind CSS config
└── README.md                     # This file
```

## 🔄 Database Schema

### Main Tables
1. **users** - User accounts (customers & admins)
2. **products** - Product catalog with pricing & inventory
3. **cart** - Shopping cart items (persistent for logged-in users)
4. **orders** - Order records with status tracking
5. **order_items** - Individual items in each order
6. **addresses** - Shipping/billing addresses
7. **reviews** - Product reviews & ratings
8. **wishlist** - User wishlist items

## 🧪 Testing the Application

### Test Customer Flow:
1. Register a new customer account
2. Browse products and add to cart
3. Proceed to checkout
4. Place an order
5. View order history

### Test Admin Flow:
1. Login with admin credentials
2. View dashboard statistics
3. Add a new product
4. Update product details
5. Manage orders (update status)
6. View all users

## 🔧 Troubleshooting

### Backend won't start:
- Ensure MySQL is running
- Check database credentials in `backend/.env`
- Run `npm run setup-db` to initialize database

### Frontend can't connect to backend:
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in frontend `.env`
- Clear browser cache and localStorage

### Database errors:
- Verify MySQL is running
- Check user has proper permissions
- Ensure database `jewelry_shop` exists

### Port already in use:
```powershell
# Change PORT in backend/.env
PORT=5001

# Or kill the process using the port
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

## 📝 Important Notes

1. **Security**: 
   - Change default admin password immediately
   - Update JWT_SECRET in production
   - Never commit `.env` files

2. **Payment**:
   - Stripe integration requires API keys
   - Test mode keys for development
   - Production keys for live site

3. **Production Deployment**:
   - Use environment variables
   - Enable HTTPS
   - Set up proper CORS
   - Use production database
   - Implement proper logging

## 📞 Support

For issues or questions:
- Check the troubleshooting section
- Review API documentation
- Examine console logs for errors

## 🎯 Next Steps

- [ ] Configure Stripe payment keys
- [ ] Change default admin password
- [ ] Add more products to the database
- [ ] Customize branding and colors
- [ ] Deploy to production server

## 📄 License

ISC License

---

**Happy Selling! 💎✨**
