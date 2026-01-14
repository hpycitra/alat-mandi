import express from 'express';
import {
    getAllProducts,
    getProductById,
    getProductsByCategory,
    createProduct,
    updateProduct,
    deleteProduct
} from '../controllers/productController.js';

const router = express.Router();

// GET semua produk
router.get('/', getAllProducts);

// GET produk berdasarkan CATEGORY_ID
router.get('/category/:categoryId', getProductsByCategory);

// GET produk berdasarkan PRODUCT_ID
router.get('/:id', getProductById);

// POST tambah produk
router.post('/', createProduct);

// PUT update produk
router.put('/:id', updateProduct);

// DELETE produk
router.delete('/:id', deleteProduct);

export default router;
