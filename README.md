# LuxeAura - Luxury Jewelry E-Commerce 💎

A modern, full-stack e-commerce platform for luxury jewelry featuring an elegant user interface with ivory, white, charcoal, and gold accents.

## 🌟 Features

### Customer Features
- ✅ **User Authentication** - Secure registration and login with JWT
- ✅ **Product Catalog** - Browse beautiful jewelry with advanced filtering
- ✅ **Shopping Cart** - Persistent cart for logged-in users
- ✅ **Secure Checkout** - Complete order placement with address management
- ✅ **Order Tracking** - View order history and status
- ✅ **Payment Integration** - Stripe payment gateway support
- ✅ **Responsive Design** - Optimized for mobile, tablet, and desktop

### Admin Features
- ✅ **Dashboard** - Comprehensive statistics and analytics
- ✅ **Product Management** - Full CRUD operations for products
- ✅ **Order Management** - Update order and payment status
- ✅ **User Management** - View and manage customer accounts
- ✅ **Inventory Control** - Track stock levels and low inventory alerts
- ✅ **Sales Analytics** - Monthly revenue and top-selling products

## 🛠️ Tech Stack

### Frontend
- React 19.2.0
- React Router DOM 7.13.0
- Tailwind CSS 4.1.18
- Vite 7.2.4

### Backend
- Node.js + Express.js 4.18.2
- MySQL Database
- JWT Authentication
- Stripe Payment Integration
- bcrypt Password Hashing

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MySQL (v5.7+)
- npm or yarn

### Easy Installation

Run the automated installation script:

```powershell
.\install.ps1
```

This will:
1. Install all frontend dependencies
2. Install all backend dependencies
3. Guide you through database setup

### Manual Installation

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed instructions.

### Quick Start Both Servers

```powershell
.\start.ps1
```

Or manually:

**Terminal 1 - Backend:**
```powershell
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```powershell
npm run dev
```

## 🔑 Default Admin Access

After database setup:
- **Email:** admin@luxeaura.com
- **Password:** Admin@123456

⚠️ **Change password immediately after first login!**

## 📚 Documentation

- [Complete Setup Guide](SETUP_GUIDE.md) - Detailed installation and configuration
- [Backend API Documentation](backend/README.md) - API endpoints and usage
- [Database Schema](backend/database/schema.sql) - Database structure

## 🎯 Project Structure

```
jwelery-app/
├── backend/              # Node.js + Express backend
│   ├── config/          # Database configuration
│   ├── routes/          # API routes
│   ├── middleware/      # Auth & validation
│   └── database/        # SQL schema
├── src/                 # React frontend
│   ├── api/            # API service layer
│   ├── components/     # React components
│   ├── context/        # State management
│   └── pages/          # Page components
└── public/             # Static assets
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove from cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details

### Admin
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/users` - Get all users
- `GET /api/orders/admin/all` - Get all orders

See [Backend Documentation](backend/README.md) for complete API reference.

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcrypt
- Role-based access control
- API rate limiting
- CORS protection
- SQL injection prevention
- Helmet security headers

## 📱 Responsive Design

Fully responsive across all devices:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🎨 Design Theme

- **Primary Color:** Gold (#D4AF37)
- **Background:** Ivory (#FFFFF5)
- **Text:** Charcoal (#2A2A2A)
- **Accent:** White with subtle shadows
- **Font:** Serif headings, Sans-serif body

## 📦 Database

MySQL database with tables for:
- Users (customers & admins)
- Products (catalog)
- Cart (persistent shopping cart)
- Orders (order tracking)
- Order Items (order details)
- Addresses (shipping/billing)

## 🧪 Testing

### Test Customer Flow
1. Register new account
2. Browse products
3. Add items to cart
4. Complete checkout
5. View order history

### Test Admin Flow
1. Login with admin credentials
2. View dashboard statistics
3. Manage products (CRUD)
4. Update order status
5. View analytics

## 🚧 Troubleshooting

### Backend won't start
- Ensure MySQL is running
- Check database credentials in `backend/.env`
- Run `npm run setup-db` to initialize database

### Frontend can't connect
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in `.env`

### Database errors
- Verify MySQL user permissions
- Check database name in `.env`

## 🔄 Environment Variables

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

### Backend (backend/.env)
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=jewelry_shop
JWT_SECRET=your_secret_key
STRIPE_SECRET_KEY=your_stripe_key
```

## 📈 Future Enhancements

- [ ] Email notifications
- [ ] Order invoice generation
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Advanced search with filters
- [ ] Product recommendations
- [ ] Multi-language support
- [ ] Social media integration

## 📄 License

ISC License

## 👨‍💻 Development

```powershell
# Install dependencies
npm install
cd backend && npm install

# Run development servers
npm run dev              # Frontend
cd backend && npm run dev  # Backend

# Build for production
npm run build
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Support

For support and questions, please refer to the [SETUP_GUIDE.md](SETUP_GUIDE.md) or create an issue.

---

**Built with ❤️ for luxury jewelry e-commerce**
