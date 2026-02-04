import express from 'express';
import db from '../config/database.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get dashboard statistics
router.get('/stats', authenticateToken, isAdmin, async (req, res) => {
  try {
    // Total revenue
    const [revenueResult] = await db.query(
      `SELECT SUM(total_amount) as total_revenue 
       FROM orders 
       WHERE payment_status = 'completed'`
    );

    // Total orders
    const [ordersResult] = await db.query(
      'SELECT COUNT(*) as total_orders FROM orders'
    );

    // Total products
    const [productsResult] = await db.query(
      'SELECT COUNT(*) as total_products FROM products WHERE is_active = true'
    );

    // Total users
    const [usersResult] = await db.query(
      "SELECT COUNT(*) as total_users FROM users WHERE role = 'customer'"
    );

    // Pending orders
    const [pendingResult] = await db.query(
      "SELECT COUNT(*) as pending_orders FROM orders WHERE order_status = 'pending'"
    );

    // Recent orders
    const [recentOrders] = await db.query(
      `SELECT o.id, o.order_number, o.total_amount, o.order_status, o.created_at,
              u.name as customer_name, u.email as customer_email
       FROM orders o
       JOIN users u ON o.user_id = u.id
       ORDER BY o.created_at DESC
       LIMIT 10`
    );

    // Low stock products
    const [lowStock] = await db.query(
      `SELECT id, name, stock_quantity, category, price
       FROM products
       WHERE is_active = true AND stock_quantity < 10
       ORDER BY stock_quantity ASC
       LIMIT 10`
    );

    // Revenue by month (last 6 months)
    const [monthlyRevenue] = await db.query(
      `SELECT 
         DATE_FORMAT(created_at, '%Y-%m') as month,
         SUM(total_amount) as revenue,
         COUNT(*) as orders
       FROM orders
       WHERE payment_status = 'completed'
         AND created_at >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
       GROUP BY DATE_FORMAT(created_at, '%Y-%m')
       ORDER BY month DESC`
    );

    // Top selling products
    const [topProducts] = await db.query(
      `SELECT 
         p.id, p.name, p.price, p.image_url,
         SUM(oi.quantity) as total_sold,
         SUM(oi.subtotal) as total_revenue
       FROM order_items oi
       JOIN products p ON oi.product_id = p.id
       JOIN orders o ON oi.order_id = o.id
       WHERE o.payment_status = 'completed'
       GROUP BY p.id
       ORDER BY total_sold DESC
       LIMIT 10`
    );

    res.json({
      success: true,
      data: {
        overview: {
          total_revenue: revenueResult[0].total_revenue || 0,
          total_orders: ordersResult[0].total_orders,
          total_products: productsResult[0].total_products,
          total_users: usersResult[0].total_users,
          pending_orders: pendingResult[0].pending_orders
        },
        recent_orders: recentOrders,
        low_stock: lowStock,
        monthly_revenue: monthlyRevenue,
        top_products: topProducts
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics'
    });
  }
});

// Get all users (Admin)
router.get('/users', authenticateToken, isAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 20, search, role } = req.query;
    
    let query = 'SELECT id, name, email, phone, role, is_active, created_at FROM users WHERE 1=1';
    const params = [];

    if (search) {
      query += ' AND (name LIKE ? OR email LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    if (role) {
      query += ' AND role = ?';
      params.push(role);
    }

    // Get total count
    const [countResult] = await db.query(
      query.replace('SELECT id, name, email, phone, role, is_active, created_at', 'SELECT COUNT(*) as total'),
      params
    );

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    const offset = (parseInt(page) - 1) * parseInt(limit);
    params.push(parseInt(limit), offset);

    const [users] = await db.query(query, params);

    res.json({
      success: true,
      data: users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: countResult[0].total,
        totalPages: Math.ceil(countResult[0].total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch users'
    });
  }
});

// Toggle user active status
router.put('/users/:id/toggle-status', authenticateToken, isAdmin, async (req, res) => {
  try {
    const [users] = await db.query(
      'SELECT is_active FROM users WHERE id = ?',
      [req.params.id]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const newStatus = !users[0].is_active;

    await db.query(
      'UPDATE users SET is_active = ? WHERE id = ?',
      [newStatus, req.params.id]
    );

    res.json({
      success: true,
      message: `User ${newStatus ? 'activated' : 'deactivated'} successfully`
    });
  } catch (error) {
    console.error('Toggle user status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update user status'
    });
  }
});

// Get all products for admin (including inactive)
router.get('/products', authenticateToken, isAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 20, search, category } = req.query;
    
    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (search) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    // Get total count
    const [countResult] = await db.query(
      query.replace('SELECT *', 'SELECT COUNT(*) as total'),
      params
    );

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    const offset = (parseInt(page) - 1) * parseInt(limit);
    params.push(parseInt(limit), offset);

    const [products] = await db.query(query, params);

    res.json({
      success: true,
      data: products,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: countResult[0].total,
        totalPages: Math.ceil(countResult[0].total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch products'
    });
  }
});

export default router;
