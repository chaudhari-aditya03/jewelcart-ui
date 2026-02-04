# Quick Reference Guide - LuxeAura Jewelry Shop

## 🚀 Installation & Setup

### One-Click Installation
```powershell
.\install.ps1
```

### Manual Setup
```powershell
# 1. Install frontend dependencies
npm install

# 2. Install backend dependencies
cd backend
npm install

# 3. Configure database
# Edit backend/.env with your MySQL password

# 4. Setup database
npm run setup-db
cd ..
```

## ▶️ Starting the Application

### Quick Start (Both Servers)
```powershell
.\start.ps1
```

### Manual Start

**Terminal 1 - Backend:**
```powershell
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```powershell
npm run dev
```

## 🌐 URLs

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000/api
- **Health Check:** http://localhost:5000/health

## 🔑 Default Credentials

### Admin Account
- **Email:** admin@luxeaura.com
- **Password:** Admin@123456

⚠️ **Change password after first login!**

## 📂 Important Files

### Configuration
- `backend/.env` - Backend environment variables
- `.env` - Frontend environment variables
- `backend/database/schema.sql` - Database schema

### API Integration
- `src/api/index.js` - Frontend API service
- `backend/routes/` - All API endpoints
- `backend/middleware/auth.js` - JWT authentication

## 🔧 Common Commands

### Frontend
```powershell
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Backend
```powershell
cd backend
npm run dev          # Start with nodemon (auto-reload)
npm start            # Start production server
npm run setup-db     # Initialize database
```

## 🗄️ Database Commands

### Setup Database
```powershell
cd backend
npm run setup-db
```

### Connect to MySQL
```powershell
mysql -u root -p
USE jewelry_shop;
```

### Useful MySQL Queries
```sql
-- View all products
SELECT * FROM products;

-- View all users
SELECT id, name, email, role FROM users;

-- View orders
SELECT * FROM orders ORDER BY created_at DESC;

-- Check admin user
SELECT * FROM users WHERE role = 'admin';
```

## 🧪 Testing the Application

### Test Customer Flow
1. Go to http://localhost:5173
2. Click "Register" → Create account
3. Browse products → Add to cart
4. Go to cart → Proceed to checkout
5. Fill address → Place order
6. View order history

### Test Admin Flow
1. Login with admin credentials
2. Access dashboard at `/dashboard`
3. View statistics
4. Add/Edit products
5. Manage orders
6. Update order status

## 🐛 Troubleshooting

### Backend won't start
```powershell
# Check if MySQL is running
Get-Service MySQL*

# Start MySQL
Start-Service MySQL80

# Verify .env configuration
cat backend/.env

# Reinstall dependencies
cd backend
Remove-Item node_modules -Recurse -Force
npm install
```

### Frontend can't connect to backend
```powershell
# Check if backend is running
curl http://localhost:5000/health

# Verify environment variable
cat .env

# Check CORS settings in backend/server.js
```

### Database connection error
```powershell
# Test MySQL connection
mysql -u root -p

# Recreate database
cd backend
npm run setup-db
```

### Port already in use
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID)
taskkill /PID <PID> /F

# Or change port in backend/.env
# PORT=5001
```

## 📋 API Testing with curl

### Register User
```powershell
curl -X POST http://localhost:5000/api/auth/register `
  -H "Content-Type: application/json" `
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

### Login
```powershell
curl -X POST http://localhost:5000/api/auth/login `
  -H "Content-Type: application/json" `
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get Products
```powershell
curl http://localhost:5000/api/products
```

### Get Profile (with token)
```powershell
curl http://localhost:5000/api/auth/profile `
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🔄 Reset Everything

### Clear Node Modules
```powershell
# Frontend
Remove-Item node_modules -Recurse -Force
npm install

# Backend
cd backend
Remove-Item node_modules -Recurse -Force
npm install
cd ..
```

### Reset Database
```powershell
cd backend
npm run setup-db
cd ..
```

### Clear Browser Data
1. Open DevTools (F12)
2. Application → Storage
3. Clear site data
4. Refresh page

## 📊 Monitoring

### Check Backend Logs
Backend logs appear in the terminal where you ran `npm run dev`

### Check Frontend Logs
Frontend logs appear in:
1. Browser Console (F12 → Console)
2. Terminal where you ran `npm run dev`

### Database Logs
```sql
-- Check recent orders
SELECT * FROM orders ORDER BY created_at DESC LIMIT 10;

-- Check product stock
SELECT name, stock_quantity FROM products WHERE stock_quantity < 10;

-- View user activity
SELECT COUNT(*) as total_users FROM users WHERE role = 'customer';
```

## 🎯 Quick Fixes

### "Cannot connect to database"
1. Check if MySQL is running
2. Verify password in `backend/.env`
3. Run `npm run setup-db`

### "Token expired" error
1. Login again to get new token
2. Check JWT_EXPIRE setting in `backend/.env`

### "Port 5000 in use"
1. Kill process: `taskkill /PID <PID> /F`
2. Or change PORT in `backend/.env`

### Cart not persisting
1. Login to save cart on server
2. Check localStorage in DevTools
3. Verify backend cart API is working

## 📞 Getting Help

- Check [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed documentation
- Check [backend/README.md](backend/README.md) for API documentation
- Review error messages in browser console
- Check backend terminal for server errors

## ⚙️ Configuration Checklist

Before running:
- [ ] Node.js installed
- [ ] MySQL installed and running
- [ ] `backend/.env` configured with correct password
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Backend dependencies installed (`cd backend && npm install`)
- [ ] Database initialized (`cd backend && npm run setup-db`)
- [ ] Both servers running (frontend on 5173, backend on 5000)

## 🎉 Everything Working?

You should see:
- ✅ Backend console: "LuxeAura Jewelry API Server Running"
- ✅ Frontend loading at http://localhost:5173
- ✅ Products displayed on homepage
- ✅ Can register/login successfully
- ✅ Can add products to cart
- ✅ Admin can access dashboard

---

**Keep this file handy for quick reference! 📌**
