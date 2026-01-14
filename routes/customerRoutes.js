import express from 'express';
import {
    getAllCustomers,
    getCustomerById,
    createCustomer,
    updateCustomer,
    deleteCustomer
} from '../controllers/customerController.js';

const router = express.Router();

// GET semua customer
router.get('/', getAllCustomers);

// GET customer berdasarkan ID
router.get('/:id', getCustomerById);

// POST tambah customer
router.post('/', createCustomer);

// PUT update customer
router.put('/:id', updateCustomer);

// DELETE hapus customer
router.delete('/:id', deleteCustomer);

export default router;
