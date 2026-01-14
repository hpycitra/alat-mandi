import db from '../config/db.js';

// GET detail berdasarkan ORDER_ID
export const getOrderDetailsByOrderId = (req, res) => {
    const { orderId } = req.params;

    const sql = `
        SELECT 
            od.ORDER_ID,
            od.PRODUCT_ID,
            p.PRODUCT_NAME AS product_name,
            od.QTY,
            od.PRICE,
            (od.QTY * od.PRICE) AS SUBTOTAL
        FROM order_details od
        JOIN products p ON od.PRODUCT_ID = p.PRODUCT_ID
        WHERE od.ORDER_ID = ?
    `;

    db.query(sql, [orderId], (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
};

// POST tambah order detail
export const createOrderDetail = (req, res) => {
    const { ORDER_ID, PRODUCT_ID, QTY, PRICE } = req.body;

    const sql = `
        INSERT INTO order_details (ORDER_ID, PRODUCT_ID, QTY, PRICE)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [ORDER_ID, PRODUCT_ID, QTY, PRICE],
        (err) => {
            if (err) return res.status(500).json(err);
            res.status(201).json({
                message: 'Order detail berhasil ditambahkan'
            });
        }
    );
};
