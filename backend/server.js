import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

// Import database
import db from './config/database.js';

// Import routes
import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import cartRoutes from './routes/cart.js';
import orderRoutes from './routes/orders.js';
import paymentRoutes from './routes/payment.js';
import adminRoutes from './routes/admin.js';

// Import middleware
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const ensureAdminUser = async () => {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@luxeaura.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123456';

  try {
    const [existingAdmin] = await db.query(
      'SELECT id FROM users WHERE email = ? LIMIT 1',
      [adminEmail]
    );

    if (existingAdmin.length === 0) {
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      await db.query(
        'INSERT INTO users (name, email, password, role, is_active) VALUES (?, ?, ?, ?, ?)',
        ['Admin User', adminEmail, hashedPassword, 'admin', true]
      );
      console.log('✅ Default admin user created');
    }
  } catch (error) {
    console.error('❌ Failed to ensure admin user:', error.message);
  }
};

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// Compression middleware
app.use(compression());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'LuxeAura Jewelry API is running',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/admin', adminRoutes);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

// Error handler middleware (must be last)
app.use(errorHandler);

// Start server
ensureAdminUser();

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════╗
║                                                    ║
║   🚀 LuxeAura Jewelry API Server Running          ║
║                                                    ║
║   Port: ${PORT}                                    ║
║   Environment: ${process.env.NODE_ENV || 'development'}              ║
║   Database: ${process.env.DB_NAME || 'jewelry_shop'}              ║
║                                                    ║
║   API Endpoints:                                   ║
║   • Auth:     http://localhost:${PORT}/api/auth        ║
║   • Products: http://localhost:${PORT}/api/products    ║
║   • Cart:     http://localhost:${PORT}/api/cart        ║
║   • Orders:   http://localhost:${PORT}/api/orders      ║
║   • Payment:  http://localhost:${PORT}/api/payment     ║
║   • Admin:    http://localhost:${PORT}/api/admin       ║
║                                                    ║
╚════════════════════════════════════════════════════╝
  `);
});

export default app;
