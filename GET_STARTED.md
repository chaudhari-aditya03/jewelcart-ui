# 🎯 GET STARTED NOW - 5 Minute Setup

## ⚡ Super Quick Start

### Step 1: Update Database Password (30 seconds)
Open `backend/.env` and change this line:
```env
DB_PASSWORD=
```
to your MySQL root password:
```env
DB_PASSWORD=your_actual_mysql_password
```

### Step 2: Run Installation Script (2 minutes)
```powershell
.\install.ps1
```

When prompted "Have you updated the database password?", type `y` and press Enter.

### Step 3: Start Everything (30 seconds)
```powershell
.\start.ps1
```

### Step 4: Open Browser
Go to: **http://localhost:5173**

**That's it! Your e-commerce site is running! 🎉**

---

## 🔐 Login to Admin Panel

1. Click "Sign In" in the top right
2. Use these credentials:
   - **Email:** admin@luxeaura.com
   - **Password:** Admin@123456
3. You'll be redirected to the admin dashboard

---

## 🛍️ Test as Customer

1. Click "Register" and create an account
2. Browse products on the homepage
3. Click any product → "Add to Cart"
4. Click cart icon → "Proceed to Checkout"
5. Fill in shipping address
6. Place order
7. View order history in your profile

---

## 📌 Important URLs

- **Main Site:** http://localhost:5173
- **Admin Dashboard:** http://localhost:5173/dashboard (after login as admin)
- **Backend API:** http://localhost:5000/api

---

## 🚨 Troubleshooting

### "Cannot connect to database"
**Fix:** Make sure MySQL is running
```powershell
Get-Service MySQL*
Start-Service MySQL80  # or your MySQL service name
```

### "Module not found"
**Fix:** Install dependencies
```powershell
npm install
cd backend
npm install
```

### "Port 5000 already in use"
**Fix:** Change port in `backend/.env`
```env
PORT=5001
```

### "Token expired" or "Not authenticated"
**Fix:** Clear browser storage and login again
- Press F12
- Go to Application → Storage
- Click "Clear site data"
- Refresh page and login

---

## 📚 Next Steps

1. **Change Admin Password**
   - Login as admin
   - Go to profile
   - Update password

2. **Add Your Products**
   - Login as admin
   - Go to Products section
   - Click "Add New Product"
   - Fill in details and save

3. **Customize Branding**
   - Update logo in `src/components/Navbar.jsx`
   - Change colors in Tailwind config
   - Update footer information

4. **Configure Stripe Payment**
   - Sign up at https://stripe.com
   - Get API keys from dashboard
   - Add to `backend/.env`:
     ```env
     STRIPE_SECRET_KEY=sk_test_your_key
     ```

5. **Deploy to Production**
   - Choose hosting (Heroku, AWS, DigitalOcean)
   - Set up production database
   - Configure environment variables
   - Deploy frontend and backend

---

## 📖 Full Documentation

- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Complete setup instructions
- [QUICK_REFERENCE.md](QUICK_REFERENCE.md) - Command cheatsheet
- [ENVIRONMENT_SETUP.md](ENVIRONMENT_SETUP.md) - Environment variables
- [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) - What's been built
- [backend/README.md](backend/README.md) - API documentation

---

## ✅ Quick Checklist

Before you start:
- [ ] MySQL installed and running
- [ ] Node.js installed (v14+)
- [ ] Updated `backend/.env` with MySQL password
- [ ] Ran `.\install.ps1`
- [ ] Ran `.\start.ps1`
- [ ] Opened http://localhost:5173 in browser

Everything checked? **You're ready to go!** 🚀

---

## 🎯 Your E-Commerce Features

✅ User registration and login
✅ Product browsing with filters
✅ Shopping cart
✅ Checkout process
✅ Order management
✅ Payment processing (Stripe)
✅ Admin dashboard
✅ Product management
✅ Order tracking
✅ User management
✅ Analytics and reports

---

## 💡 Pro Tips

1. **Keep Both Terminals Open**
   - One for backend (shows API logs)
   - One for frontend (shows UI logs)

2. **Use Admin Panel Wisely**
   - Add real products
   - Monitor orders
   - Manage inventory
   - View analytics

3. **Test Everything**
   - Register as customer
   - Place test orders
   - Try admin features
   - Check mobile view

4. **Backup Your Database**
   ```powershell
   mysqldump -u root -p jewelry_shop > backup.sql
   ```

5. **Monitor Logs**
   - Backend terminal shows API requests
   - Browser console shows frontend errors
   - Check both when debugging

---

## 🎉 Success Indicators

You'll know it's working when you see:

✅ Backend console shows: "✅ MySQL Database connected successfully"
✅ Backend console shows: "LuxeAura Jewelry API Server Running"
✅ Frontend loads with products on homepage
✅ You can register/login successfully
✅ Products can be added to cart
✅ Admin can access dashboard

---

## 🆘 Need Help?

1. Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
2. Review error messages in:
   - Backend terminal
   - Frontend terminal
   - Browser console (F12)
3. Verify all steps in [SETUP_GUIDE.md](SETUP_GUIDE.md)
4. Check [QUICK_REFERENCE.md](QUICK_REFERENCE.md) for commands

---

## 🚀 Ready to Launch Your Business?

This is a **production-ready** e-commerce platform with:
- ✅ Secure authentication
- ✅ Payment processing
- ✅ Order management
- ✅ Admin dashboard
- ✅ Real-time inventory
- ✅ Mobile responsive
- ✅ Professional security

**All you need to do is:**
1. Add your products
2. Customize branding
3. Configure payment gateway
4. Deploy to production
5. Start selling! 💰

---

**Everything is ready. Start building your jewelry empire! 💎✨**

---

## 📞 Quick Commands Reference

```powershell
# Start everything
.\start.ps1

# Backend only
cd backend
npm run dev

# Frontend only
npm run dev

# Reset database
cd backend
npm run setup-db

# Install dependencies
npm install
cd backend
npm install
```

---

**Happy Selling! Your full-stack e-commerce platform is ready! 🎊**
