import express from 'express';
import {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
} from '../controllers/categoryController.js';

const router = express.Router();

// GET semua kategori
router.get('/', getAllCategories);

// GET kategori berdasarkan ID
router.get('/:id', getCategoryById);

// POST tambah kategori
router.post('/', createCategory);

// PUT update kategori
router.put('/:id', updateCategory);

// DELETE hapus kategori
router.delete('/:id', deleteCategory);

export default router;
