import express from 'express';
import { body } from 'express-validator';
import db from '../config/database.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';
import { validate } from '../middleware/validator.js';

const router = express.Router();

// Get all products (public)
router.get('/', async (req, res) => {
  try {
    const { 
      category, 
      metal, 
      minPrice, 
      maxPrice, 
      sort = 'created_at', 
      order = 'DESC',
      page = 1,
      limit = 12,
      search 
    } = req.query;

    let query = 'SELECT * FROM products WHERE is_active = true';
    const params = [];

    // Filters
    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    if (metal) {
      query += ' AND metal = ?';
      params.push(metal);
    }

    if (minPrice) {
      query += ' AND price >= ?';
      params.push(parseFloat(minPrice));
    }

    if (maxPrice) {
      query += ' AND price <= ?';
      params.push(parseFloat(maxPrice));
    }

    if (search) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    // Count total
    const [countResult] = await db.query(
      query.replace('SELECT *', 'SELECT COUNT(*) as total'),
      params
    );
    const total = countResult[0].total;

    // Sorting
    const validSortFields = ['price', 'rating', 'created_at', 'name'];
    const validOrders = ['ASC', 'DESC'];
    
    const sortField = validSortFields.includes(sort) ? sort : 'created_at';
    const sortOrder = validOrders.includes(order.toUpperCase()) ? order.toUpperCase() : 'DESC';
    
    query += ` ORDER BY ${sortField} ${sortOrder}`;

    // Pagination
    const offset = (parseInt(page) - 1) * parseInt(limit);
    query += ' LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    const [products] = await db.query(query, params);

    res.json({
      success: true,
      data: products,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit))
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

// Get featured products (public)
router.get('/featured', async (req, res) => {
  try {
    const [products] = await db.query(
      'SELECT * FROM products WHERE is_featured = true AND is_active = true ORDER BY rating DESC LIMIT 6'
    );

    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    console.error('Get featured products error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch featured products'
    });
  }
});

// Get single product (public)
router.get('/:id', async (req, res) => {
  try {
    const [products] = await db.query(
      'SELECT * FROM products WHERE id = ? AND is_active = true',
      [req.params.id]
    );

    if (products.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      data: products[0]
    });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch product'
    });
  }
});

// Create product (Admin only)
router.post('/', authenticateToken, isAdmin, [
  body('name').trim().notEmpty().withMessage('Product name is required'),
  body('price').isFloat({ min: 0 }).withMessage('Valid price is required'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('metal').optional().trim(),
  body('description').optional().trim(),
  body('stock_quantity').optional().isInt({ min: 0 }),
  body('image_url').optional().trim(),
  body('is_featured').optional().isBoolean()
], validate, async (req, res) => {
  try {
    const { 
      name, 
      description, 
      price, 
      metal, 
      category, 
      stock_quantity = 0, 
      image_url, 
      is_featured = false 
    } = req.body;

    const [result] = await db.query(
      `INSERT INTO products 
       (name, description, price, metal, category, stock_quantity, image_url, is_featured) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, description, price, metal, category, stock_quantity, image_url, is_featured]
    );

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: {
        id: result.insertId,
        name,
        price,
        category
      }
    });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create product'
    });
  }
});

// Update product (Admin only)
router.put('/:id', authenticateToken, isAdmin, [
  body('name').optional().trim().notEmpty(),
  body('price').optional().isFloat({ min: 0 }),
  body('category').optional().trim().notEmpty(),
  body('metal').optional().trim(),
  body('description').optional().trim(),
  body('stock_quantity').optional().isInt({ min: 0 }),
  body('image_url').optional().trim(),
  body('is_featured').optional().isBoolean(),
  body('is_active').optional().isBoolean()
], validate, async (req, res) => {
  try {
    const updates = [];
    const values = [];

    const allowedFields = [
      'name', 'description', 'price', 'metal', 'category', 
      'stock_quantity', 'image_url', 'is_featured', 'is_active'
    ];

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updates.push(`${field} = ?`);
        values.push(req.body[field]);
      }
    });

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update'
      });
    }

    values.push(req.params.id);

    const [result] = await db.query(
      `UPDATE products SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      message: 'Product updated successfully'
    });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update product'
    });
  }
});

// Delete product (Admin only)
router.delete('/:id', authenticateToken, isAdmin, async (req, res) => {
  try {
    const [result] = await db.query(
      'UPDATE products SET is_active = false WHERE id = ?',
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete product'
    });
  }
});

// Get product categories (public)
router.get('/meta/categories', async (req, res) => {
  try {
    const [categories] = await db.query(
      'SELECT DISTINCT category FROM products WHERE is_active = true ORDER BY category'
    );

    res.json({
      success: true,
      data: categories.map(c => c.category)
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch categories'
    });
  }
});

// Get product metals (public)
router.get('/meta/metals', async (req, res) => {
  try {
    const [metals] = await db.query(
      'SELECT DISTINCT metal FROM products WHERE is_active = true AND metal IS NOT NULL ORDER BY metal'
    );

    res.json({
      success: true,
      data: metals.map(m => m.metal)
    });
  } catch (error) {
    console.error('Get metals error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch metals'
    });
  }
});

export default router;
