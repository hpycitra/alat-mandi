import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// import routes
import productRoutes from './routes/productRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import customerRoutes from './routes/customerRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import orderDetailRoutes from './routes/order_detailRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ===== Middleware =====
app.use(cors());
app.use(express.json());

// ===== API Routes =====
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/order-details', orderDetailRoutes);

// ===== Root =====
app.get('/', (req, res) => {
    res.send('API E-Commerce Backend Ready!');
});

// ===== Server =====
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
