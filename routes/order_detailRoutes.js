import express from 'express';
import {
    getOrderDetailsByOrderId,
    createOrderDetail
} from '../controllers/order_detailControllers.js';

const router = express.Router();

// GET detail order berdasarkan ORDER_ID
router.get('/:orderId', getOrderDetailsByOrderId);

// POST tambah detail order
router.post('/', createOrderDetail);

export default router;
