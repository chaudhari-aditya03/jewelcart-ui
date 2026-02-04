# Admin Dashboard Guide

## Overview
A comprehensive admin dashboard system for managing your LuxeAura jewelry e-commerce platform. The admin panel provides full control over products, orders, users, and business analytics.

## 🎯 Features

### 1. **Admin Dashboard** (`/admin`)
Main analytics and overview page showing:
- **Revenue Statistics**
  - Total revenue with growth indicators
  - Monthly revenue trends (last 6 months)
  - Revenue breakdown charts
  
- **Order Metrics**
  - Total orders count
  - Pending orders alert
  - Recent orders overview
  - Order status distribution

- **Product Management**
  - Total products count
  - Low stock alerts
  - Top selling products

- **Customer Analytics**
  - Total customers/users
  - Active users count
  - Customer growth trends

- **Quick Actions**
  - Direct links to manage products
  - View and process orders
  - Manage users

### 2. **Product Management** (`/admin/products`)
Complete CRUD operations for products:

**Features:**
- ✅ View all products in grid layout
- ✅ Add new products
- ✅ Edit existing products
- ✅ Delete products (soft delete)
- ✅ Search products by name/description
- ✅ Filter by category
- ✅ Toggle product active/inactive status
- ✅ Mark products as featured
- ✅ Real-time stock level display
- ✅ Product image management

**Product Fields:**
- Name (required)
- Description
- Price (required)
- Stock Quantity (required)
- Category (required): Rings, Necklaces, Earrings, Bracelets, Pendants
- Metal Type: Gold-Plated, Silver-Plated, American Diamond, Sterling Silver, Rose Gold
- Image URL
- Featured status
- Active status

**Product Actions:**
- **Edit**: Modify all product details
- **Delete**: Remove product from catalog
- **Toggle Featured**: Promote/demote from featured section
- **Toggle Active**: Enable/disable product visibility

### 3. **Order Management** (`/admin/orders`)
Comprehensive order tracking and management:

**Features:**
- ✅ View all customer orders
- ✅ Search by order number, customer name, or email
- ✅ Filter by order status
- ✅ View detailed order information
- ✅ Update order status
- ✅ Update payment status
- ✅ Track order timeline
- ✅ View customer information
- ✅ See order items with images

**Order Statuses:**
- 🟡 **Pending**: New orders awaiting processing
- 🔵 **Processing**: Order being prepared
- 🟣 **Shipped**: Order dispatched to customer
- 🟢 **Delivered**: Order successfully delivered
- 🔴 **Cancelled**: Order cancelled

**Payment Statuses:**
- 🟡 **Pending**: Payment not received
- 🟢 **Paid**: Payment confirmed
- 🔴 **Failed**: Payment failed
- ⚪ **Refunded**: Payment refunded

**Order Details Modal:**
- Customer information (name, email, phone)
- Shipping address
- Order items with quantities and prices
- Order summary with totals
- Status management dropdowns
- Real-time status updates

### 4. **User Management** (`/admin/users`)
Complete user account administration:

**Features:**
- ✅ View all registered users
- ✅ Search users by name, email, or phone
- ✅ Filter by role (Admin/Customer)
- ✅ Filter by status (Active/Inactive)
- ✅ Activate/deactivate user accounts
- ✅ View user statistics
- ✅ See user join dates
- ✅ Role-based display

**User Statistics:**
- Total users count
- Active users count
- Admins count
- Customers count

**User Actions:**
- **Activate**: Enable user account
- **Deactivate**: Disable user account (prevents login)

## 🎨 UI/UX Features

### Design Elements
- **Color Scheme**: 
  - Primary Gold: `#D4AF37`
  - Background: `#FFFFF5`
  - Dark Text: `#2A2A2A`
  - Light Text: `#4A4A4A`

- **Typography**:
  - Headings: Serif fonts for elegance
  - Body: Sans-serif for readability

- **Components**:
  - Rounded corners (rounded-2xl, rounded-full)
  - Soft shadows for depth
  - Gradient backgrounds for emphasis
  - Smooth transitions and hover effects

### Responsive Design
- Mobile-optimized layouts
- Grid to column stacking on small screens
- Touch-friendly buttons and inputs
- Adaptive navigation

### User Experience
- Loading states with skeleton screens
- Success/error message notifications
- Confirmation dialogs for destructive actions
- Real-time data updates
- Search and filter capabilities
- Modal windows for detailed views

## 🔐 Security & Access Control

### Authentication
- JWT token-based authentication
- Automatic token validation
- Secure API communication
- Session management

### Authorization
- Role-based access control (RBAC)
- Admin-only routes protected
- Automatic redirect for non-admin users
- User cannot deactivate their own account

### Route Protection
All admin routes are protected:
- Checks authentication status
- Validates admin role
- Redirects to login if unauthorized

## 📡 Backend Integration

### API Endpoints Used

**Admin Stats:**
```javascript
GET /api/admin/stats
```
Returns: Overview statistics, recent orders, low stock products, monthly revenue, top products

**Product Management:**
```javascript
GET    /api/products          // List all products
POST   /api/products          // Create new product
GET    /api/products/:id      // Get product details
PUT    /api/products/:id      // Update product
DELETE /api/products/:id      // Delete product
```

**Order Management:**
```javascript
GET /api/orders/admin/all           // List all orders
GET /api/orders/admin/:id           // Get order details
PUT /api/orders/admin/:id/status    // Update order status
PUT /api/orders/admin/:id/payment   // Update payment status
```

**User Management:**
```javascript
GET /api/admin/users                    // List all users
PUT /api/admin/users/:id/toggle-status  // Toggle user active status
```

## 🚀 Getting Started

### Accessing Admin Dashboard

1. **Login as Admin:**
   - Go to: http://localhost:5173/login
   - Email: `admin@luxeaura.com`
   - Password: `Admin@123456`

2. **Navigate to Dashboard:**
   - After login, you'll be automatically redirected to `/admin`
   - Or click on your profile dropdown → "Admin Dashboard"

### Admin Routes
- `/admin` - Main dashboard
- `/admin/products` - Product management
- `/admin/orders` - Order management
- `/admin/users` - User management

## 📋 Common Tasks

### Adding a New Product
1. Go to `/admin/products`
2. Click "Add Product" button
3. Fill in product details:
   - Enter product name
   - Add description
   - Set price
   - Set stock quantity
   - Select category
   - Choose metal type (optional)
   - Add image URL
   - Toggle featured/active status
4. Click "Create Product"

### Processing an Order
1. Go to `/admin/orders`
2. Click "View Details" on any order
3. Review order information
4. Update order status dropdown:
   - Pending → Processing → Shipped → Delivered
5. Update payment status if needed
6. Changes save automatically

### Managing Users
1. Go to `/admin/users`
2. Use search/filters to find users
3. Click "Activate" or "Deactivate" to toggle user status
4. Deactivated users cannot login

### Monitoring Low Stock
1. Check admin dashboard home (`/admin`)
2. "Low Stock Alert" panel shows products with low inventory
3. Click "Manage →" to go to product management
4. Edit products to update stock quantities

## 🎯 Best Practices

### Product Management
- Keep product images consistent (same dimensions)
- Write clear, detailed descriptions
- Set appropriate stock levels
- Use featured status for promotions
- Deactivate instead of deleting products (preserves order history)

### Order Management
- Process orders promptly
- Update status as orders progress
- Confirm payment before shipping
- Use "Processing" status while preparing orders
- Mark as "Shipped" with tracking info
- Update to "Delivered" after confirmation

### User Management
- Review new user accounts regularly
- Deactivate suspicious accounts
- Monitor admin account access
- Keep customer data secure

## 📊 Analytics Interpretation

### Revenue Overview
- **Bar charts** show monthly trends
- **Growth indicators** show percentage change
- **Top products** help identify bestsellers

### Order Status Distribution
- High pending orders = need attention
- Processing/shipped = orders in progress
- Delivered = successful completions

### Stock Management
- Red alerts = immediate restocking needed
- Monitor fast-moving products
- Plan inventory based on sales data

## 🛠️ Technical Details

### Component Structure
```
src/pages/
├── AdminDashboard.jsx    # Main analytics dashboard
├── AdminProducts.jsx     # Product CRUD management
├── AdminOrders.jsx       # Order management
└── AdminUsers.jsx        # User management
```

### State Management
- Local state for component data
- useAuth hook for authentication
- API calls for backend communication
- Real-time updates on actions

### Data Flow
1. Component mounts → Load data from API
2. User action → Update via API
3. Success → Refresh data
4. Show success/error message
5. Auto-clear messages after 3 seconds

## 🐛 Troubleshooting

### Cannot Access Admin Dashboard
- Ensure you're logged in
- Verify your account has admin role
- Check console for errors
- Clear browser cache and retry

### Products Not Updating
- Check network tab for API errors
- Verify backend is running
- Ensure JWT token is valid
- Check required fields are filled

### Orders Not Loading
- Verify backend connection
- Check database has order data
- Review console for errors
- Ensure authentication token is valid

### Images Not Displaying
- Verify image URL is accessible
- Check for CORS issues
- Use valid image formats (jpg, png, webp)
- Ensure URLs are properly formatted

## 📱 Mobile Experience

The admin dashboard is fully responsive:
- **Tablet (768px+)**: Two-column layouts
- **Mobile (<768px)**: Single-column stacked layout
- **Touch-friendly**: Large buttons and inputs
- **Optimized navigation**: Collapsible menus

## 🔄 Future Enhancements

Potential improvements:
- [ ] Bulk product operations
- [ ] Advanced analytics charts
- [ ] Email notifications for orders
- [ ] Product image upload (currently URL-based)
- [ ] Discount/coupon management
- [ ] Inventory alerts via email
- [ ] Order export to CSV/Excel
- [ ] Customer communication system
- [ ] Reviews and ratings management
- [ ] Sales reports generation

## 📞 Support

For issues or questions:
1. Check this guide first
2. Review API documentation in `backend/README.md`
3. Check browser console for errors
4. Verify backend logs
5. Ensure all services are running

## 🎓 Training Resources

**For New Admins:**
1. Read this guide thoroughly
2. Practice with test products
3. Create test orders to understand flow
4. Familiarize yourself with all sections
5. Learn keyboard shortcuts for efficiency

**Key Metrics to Monitor Daily:**
- Pending orders count
- Low stock products
- Total revenue
- New user registrations

---

**Version:** 1.0  
**Last Updated:** February 2026  
**Maintained by:** LuxeAura Development Team
