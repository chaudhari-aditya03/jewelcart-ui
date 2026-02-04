# LuxeAura Jewelry - Backend API

Full-featured Node.js + Express.js + MySQL backend for the LuxeAura Jewelry e-commerce platform.

## Features

- ✅ JWT Authentication & Authorization
- ✅ User Registration & Login
- ✅ Admin Panel with Dashboard
- ✅ Product Management (CRUD)
- ✅ Shopping Cart System
- ✅ Order Management
- ✅ Payment Integration (Stripe)
- ✅ Secure API with Helmet & Rate Limiting
- ✅ MySQL Database with Connection Pool
- ✅ RESTful API Design

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens)
- **Payment**: Stripe
- **Security**: Helmet, bcryptjs, CORS
- **Validation**: express-validator

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

## Installation

1. **Install dependencies**:
```bash
cd backend
npm install
```

2. **Configure environment variables**:
   - Copy `.env.example` to `.env`
   - Update the values in `.env`:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=jewelry_shop
   JWT_SECRET=your_secret_key
   ```

3. **Setup database**:
```bash
npm run setup-db
```

This will:
- Create the database
- Create all tables
- Insert sample products
- Create default admin user

**Default Admin Credentials**:
- Email: `admin@luxeaura.com`
- Password: `Admin@123456`

4. **Start the server**:

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - User login
- `GET /profile` - Get user profile (Protected)
- `PUT /profile` - Update profile (Protected)
- `PUT /change-password` - Change password (Protected)

### Products (`/api/products`)
- `GET /` - Get all products (with filters)
- `GET /featured` - Get featured products
- `GET /:id` - Get single product
- `POST /` - Create product (Admin)
- `PUT /:id` - Update product (Admin)
- `DELETE /:id` - Delete product (Admin)
- `GET /meta/categories` - Get all categories
- `GET /meta/metals` - Get all metal types

### Cart (`/api/cart`)
- `GET /` - Get user cart (Protected)
- `POST /` - Add to cart (Protected)
- `PUT /:id` - Update cart item (Protected)
- `DELETE /:id` - Remove from cart (Protected)
- `DELETE /` - Clear cart (Protected)

### Orders (`/api/orders`)
- `POST /` - Create order (Protected)
- `GET /` - Get user orders (Protected)
- `GET /:id` - Get order details (Protected)
- `PUT /:id/cancel` - Cancel order (Protected)
- `GET /admin/all` - Get all orders (Admin)
- `PUT /admin/:id/status` - Update order status (Admin)
- `PUT /admin/:id/payment` - Update payment status (Admin)

### Payment (`/api/payment`)
- `POST /create-payment-intent` - Create Stripe payment intent (Protected)
- `POST /confirm-payment` - Confirm payment (Protected)
- `POST /webhook` - Stripe webhook

### Admin (`/api/admin`)
- `GET /stats` - Dashboard statistics (Admin)
- `GET /users` - Get all users (Admin)
- `PUT /users/:id/toggle-status` - Toggle user status (Admin)
- `GET /products` - Get all products including inactive (Admin)

## Database Schema

### Tables
1. **users** - User accounts
2. **products** - Product catalog
3. **cart** - Shopping cart items
4. **orders** - Order records
5. **order_items** - Order line items
6. **addresses** - User addresses
7. **reviews** - Product reviews
8. **wishlist** - User wishlists

See `database/schema.sql` for complete schema.

## Authentication

Protected routes require JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Rate limiting on API endpoints
- Helmet for security headers
- CORS configuration
- SQL injection prevention with parameterized queries
- Input validation with express-validator

## Error Handling

All API responses follow this format:

Success:
```json
{
  "success": true,
  "data": {},
  "message": "Success message"
}
```

Error:
```json
{
  "success": false,
  "message": "Error message"
}
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| DB_HOST | MySQL host | localhost |
| DB_USER | MySQL user | root |
| DB_PASSWORD | MySQL password | - |
| DB_NAME | Database name | jewelry_shop |
| JWT_SECRET | JWT secret key | - |
| JWT_EXPIRE | JWT expiration | 7d |
| STRIPE_SECRET_KEY | Stripe secret key | - |
| FRONTEND_URL | Frontend URL | http://localhost:5173 |

## Development

Run in development mode with auto-reload:
```bash
npm run dev
```

## Production

Build and run in production:
```bash
npm start
```

## License

ISC

## Support

For support, email support@luxeaura.com
