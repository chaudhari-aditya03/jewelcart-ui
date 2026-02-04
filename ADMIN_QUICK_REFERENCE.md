# 🎯 Admin Quick Reference Card

## 🔑 Admin Login
```
URL: http://localhost:5173/login
Email: admin@luxeaura.com
Password: Admin@123456
```

## 📍 Admin Routes
```
/admin              → Main Dashboard
/admin/products     → Product Management
/admin/orders       → Order Management
/admin/users        → User Management
```

## 🛠️ Quick Actions

### ➕ Add Product
Products → Add Product → Fill Form → Create

**Required Fields:** Name, Price, Stock, Category

### 📝 Edit Product
Products → Edit Button → Modify → Update

### 🗑️ Delete Product
Products → Delete Button → Confirm

### ⭐ Toggle Featured
Products → Mark Featured Button

### ✅ Update Order Status
Orders → View Details → Change Status Dropdown

**Status Flow:** Pending → Processing → Shipped → Delivered

### 💳 Update Payment Status
Orders → View Details → Change Payment Dropdown

**Options:** Pending → Paid / Failed / Refunded

### 👤 Manage Users
Users → Search → Activate/Deactivate Button

## 📊 Dashboard Metrics

### Overview Cards
- 💰 Total Revenue (with growth %)
- 🛒 Total Orders (with growth %)
- 📦 Total Products
- 👥 Total Customers (with growth %)

### Key Sections
- 📋 Recent Orders (last 5)
- ⚠️ Low Stock Alert (products < 10 stock)
- 🏆 Top Selling Products (by revenue)
- 📈 Monthly Revenue Chart (6 months)

## 🎨 Status Colors

### Order Status
- 🟡 Pending - Yellow
- 🔵 Processing - Blue
- 🟣 Shipped - Purple
- 🟢 Delivered - Green
- 🔴 Cancelled - Red

### Payment Status
- 🟡 Pending - Yellow
- 🟢 Paid - Green
- 🔴 Failed - Red
- ⚪ Refunded - Gray

### User Status
- 🟢 Active - Green
- 🔴 Inactive - Red

### Product Status
- 🟢 Active - Visible to customers
- 🔴 Inactive - Hidden from customers
- ⭐ Featured - Shown in featured section

## 🔍 Search & Filter

### Products
- Search by: Name, Description
- Filter by: Category (Rings, Necklaces, Earrings, Bracelets, Pendants)

### Orders
- Search by: Order Number, Customer Name, Email
- Filter by: Status (Pending, Processing, Shipped, Delivered, Cancelled)

### Users
- Search by: Name, Email, Phone
- Filter by: Role (Admin, Customer), Status (Active, Inactive)

## 📦 Product Categories
- Rings
- Necklaces
- Earrings
- Bracelets
- Pendants

## 💎 Metal Types
- Gold-Plated
- Silver-Plated
- American Diamond / CZ
- Sterling Silver
- Rose Gold

## ⚡ Keyboard Shortcuts

### Navigation
- Click Logo → Home
- Profile Dropdown → Admin Dashboard / Logout

### Forms
- Enter → Submit
- Esc → Close Modal (when focused)

## 🚨 Important Alerts

### Low Stock Warning
**Trigger:** Product stock < 10 units
**Action:** Restock immediately

### Pending Orders Alert
**Trigger:** Orders in pending status
**Action:** Process within 24 hours

## 📱 Mobile Access
All admin features work on mobile devices with responsive layouts.

## 🔐 Security Notes
- Cannot deactivate your own account
- All actions require admin role
- JWT token expires after 7 days
- Auto-logout on token expiry

## 💡 Pro Tips

1. **Process orders daily** to maintain customer satisfaction
2. **Monitor low stock** to avoid out-of-stock situations
3. **Feature seasonal products** to boost sales
4. **Review top products** to optimize inventory
5. **Check analytics weekly** to track business growth
6. **Keep product info updated** for accurate listings
7. **Respond to pending orders** within 24 hours
8. **Regular user account review** for security

## 🆘 Troubleshooting

### Can't Login
- Verify credentials
- Check backend is running (port 5000)
- Clear browser cache

### Products Not Showing
- Check "Active" status
- Verify image URLs are valid
- Refresh page

### Orders Not Loading
- Ensure backend connection
- Check console for errors
- Verify authentication

### Changes Not Saving
- Check network tab for errors
- Verify required fields filled
- Ensure backend is running

## 📞 Need Help?
See **ADMIN_DASHBOARD_GUIDE.md** for detailed instructions

---

**Print this card for quick reference!** 📄
