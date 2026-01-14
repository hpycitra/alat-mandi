import express from 'express';

// import routes
import productRoutes from './productRoutes.js';
import categoryRoutes from './categoryRoutes.js';
import customerRoutes from './customerRoutes.js';
import orderRoutes from './orderRoutes.js';
import orderDetailRoutes from './order_detailRoutes.js';

const router = express.Router();

// ===== MASTER DATA =====
router.use('/products', productRoutes);
router.use('/categories', categoryRoutes);
router.use('/customers', customerRoutes);

// ===== TRANSAKSI =====
router.use('/orders', orderRoutes);
router.use('/order-details', orderDetailRoutes);

export default router;
