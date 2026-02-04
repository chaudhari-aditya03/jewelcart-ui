import express from 'express';
import { body } from 'express-validator';
import db from '../config/database.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';
import { validate } from '../middleware/validator.js';

const router = express.Router();

// Generate unique order number
function generateOrderNumber() {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `ORD-${timestamp}-${random}`;
}

// Create order from cart
router.post('/', authenticateToken, [
  body('shipping_address').isObject().withMessage('Shipping address is required'),
  body('shipping_address.full_name').notEmpty(),
  body('shipping_address.phone').notEmpty(),
  body('shipping_address.address_line1').notEmpty(),
  body('shipping_address.city').notEmpty(),
  body('shipping_address.state').notEmpty(),
  body('shipping_address.postal_code').notEmpty(),
  body('payment_method').optional().trim()
], validate, async (req, res) => {
  const connection = await db.getConnection();
  
  try {
    await connection.beginTransaction();

    const { shipping_address, billing_address, notes, payment_method = 'COD' } = req.body;

    // Get cart items
    const [cartItems] = await connection.query(
      `SELECT c.product_id, c.quantity, p.name, p.price, p.stock_quantity
       FROM cart c
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = ? AND p.is_active = true`,
      [req.user.id]
    );

    if (cartItems.length === 0) {
      await connection.rollback();
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }

    // Check stock availability
    for (const item of cartItems) {
      if (item.stock_quantity < item.quantity) {
        await connection.rollback();
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${item.name}`
        });
      }
    }

    // Calculate total
    const total_amount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Create order
    const order_number = generateOrderNumber();
    const [orderResult] = await connection.query(
      `INSERT INTO orders 
       (user_id, order_number, total_amount, payment_method, shipping_address, billing_address, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        req.user.id,
        order_number,
        total_amount,
        payment_method,
        JSON.stringify(shipping_address),
        billing_address ? JSON.stringify(billing_address) : JSON.stringify(shipping_address),
        notes || null
      ]
    );

    const order_id = orderResult.insertId;

    // Create order items and update stock
    for (const item of cartItems) {
      await connection.query(
        `INSERT INTO order_items 
         (order_id, product_id, product_name, product_price, quantity, subtotal)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [order_id, item.product_id, item.name, item.price, item.quantity, item.price * item.quantity]
      );

      // Update stock
      await connection.query(
        'UPDATE products SET stock_quantity = stock_quantity - ? WHERE id = ?',
        [item.quantity, item.product_id]
      );
    }

    // Clear cart
    await connection.query('DELETE FROM cart WHERE user_id = ?', [req.user.id]);

    await connection.commit();

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      data: {
        order_id,
        order_number,
        total_amount
      }
    });
  } catch (error) {
    await connection.rollback();
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create order'
    });
  } finally {
    connection.release();
  }
});

// Get user orders
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    const [orders] = await db.query(
      `SELECT id, order_number, total_amount, payment_status, payment_method,
              order_status, created_at, updated_at
       FROM orders
       WHERE user_id = ?
       ORDER BY created_at DESC
       LIMIT ? OFFSET ?`,
      [req.user.id, parseInt(limit), offset]
    );

    // Get total count
    const [countResult] = await db.query(
      'SELECT COUNT(*) as total FROM orders WHERE user_id = ?',
      [req.user.id]
    );

    res.json({
      success: true,
      data: orders,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: countResult[0].total,
        totalPages: Math.ceil(countResult[0].total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders'
    });
  }
});

// Get single order details
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const [orders] = await db.query(
      `SELECT * FROM orders WHERE id = ? AND user_id = ?`,
      [req.params.id, req.user.id]
    );

    if (orders.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    const order = orders[0];

    // Get order items
    const [items] = await db.query(
      `SELECT oi.*, p.image_url, p.metal, p.category
       FROM order_items oi
       LEFT JOIN products p ON oi.product_id = p.id
       WHERE oi.order_id = ?`,
      [req.params.id]
    );

    order.items = items;
    order.shipping_address = JSON.parse(order.shipping_address);
    order.billing_address = order.billing_address ? JSON.parse(order.billing_address) : null;

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch order'
    });
  }
});

// Cancel order
router.put('/:id/cancel', authenticateToken, async (req, res) => {
  const connection = await db.getConnection();
  
  try {
    await connection.beginTransaction();

    // Get order
    const [orders] = await connection.query(
      'SELECT id, order_status FROM orders WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );

    if (orders.length === 0) {
      await connection.rollback();
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    const order = orders[0];

    if (order.order_status !== 'pending' && order.order_status !== 'processing') {
      await connection.rollback();
      return res.status(400).json({
        success: false,
        message: 'Order cannot be cancelled'
      });
    }

    // Get order items
    const [items] = await connection.query(
      'SELECT product_id, quantity FROM order_items WHERE order_id = ?',
      [req.params.id]
    );

    // Restore stock
    for (const item of items) {
      await connection.query(
        'UPDATE products SET stock_quantity = stock_quantity + ? WHERE id = ?',
        [item.quantity, item.product_id]
      );
    }

    // Update order status
    await connection.query(
      'UPDATE orders SET order_status = ? WHERE id = ?',
      ['cancelled', req.params.id]
    );

    await connection.commit();

    res.json({
      success: true,
      message: 'Order cancelled successfully'
    });
  } catch (error) {
    await connection.rollback();
    console.error('Cancel order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to cancel order'
    });
  } finally {
    connection.release();
  }
});

// Admin: Get all orders
router.get('/admin/all', authenticateToken, isAdmin, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      status, 
      payment_status,
      search 
    } = req.query;
    
    let query = `SELECT o.*, u.name as customer_name, u.email as customer_email
                 FROM orders o
                 JOIN users u ON o.user_id = u.id
                 WHERE 1=1`;
    const params = [];

    if (status) {
      query += ' AND o.order_status = ?';
      params.push(status);
    }

    if (payment_status) {
      query += ' AND o.payment_status = ?';
      params.push(payment_status);
    }

    if (search) {
      query += ' AND (o.order_number LIKE ? OR u.name LIKE ? OR u.email LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    // Get total count
    const [countResult] = await db.query(
      query.replace('SELECT o.*, u.name as customer_name, u.email as customer_email', 'SELECT COUNT(*) as total'),
      params
    );

    query += ' ORDER BY o.created_at DESC LIMIT ? OFFSET ?';
    const offset = (parseInt(page) - 1) * parseInt(limit);
    params.push(parseInt(limit), offset);

    const [orders] = await db.query(query, params);

    res.json({
      success: true,
      data: orders,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: countResult[0].total,
        totalPages: Math.ceil(countResult[0].total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders'
    });
  }
});

// Admin: Update order status
router.put('/admin/:id/status', authenticateToken, isAdmin, [
  body('order_status').isIn(['pending', 'processing', 'shipped', 'delivered', 'cancelled'])
], validate, async (req, res) => {
  try {
    const { order_status } = req.body;

    const [result] = await db.query(
      'UPDATE orders SET order_status = ? WHERE id = ?',
      [order_status, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.json({
      success: true,
      message: 'Order status updated successfully'
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update order status'
    });
  }
});

// Admin: Update payment status
router.put('/admin/:id/payment', authenticateToken, isAdmin, [
  body('payment_status').isIn(['pending', 'completed', 'failed', 'refunded'])
], validate, async (req, res) => {
  try {
    const { payment_status } = req.body;

    const [result] = await db.query(
      'UPDATE orders SET payment_status = ? WHERE id = ?',
      [payment_status, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.json({
      success: true,
      message: 'Payment status updated successfully'
    });
  } catch (error) {
    console.error('Update payment status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update payment status'
    });
  }
});

export default router;
