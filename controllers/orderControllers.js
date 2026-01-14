import db from '../config/db.js';

// GET semua order
export const getAllOrders = (req, res) => {
    const sql = `
        SELECT 
            o.ORDER_ID,
            o.ORDER_DATE,
            o.TOTAL,
            c.CUST_NAME,
            pm.METHOD
        FROM orders o
        LEFT JOIN customers c ON o.CUST_ID = c.CUST_ID
        LEFT JOIN payment_methods pm ON o.METHOD_ID = pm.METHOD_ID
        ORDER BY o.ORDER_ID DESC
    `;

    db.query(sql, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
};

// GET order by ID
export const getOrderById = (req, res) => {
    const { id } = req.params;

    db.query(
        'SELECT * FROM orders WHERE ORDER_ID = ?',
        [id],
        (err, results) => {
            if (err) return res.status(500).json(err);
            if (results.length === 0)
                return res.status(404).json({ message: 'Order tidak ditemukan' });
            res.json(results[0]);
        }
    );
};

// POST buat order
export const createOrder = (req, res) => {
    const {
        CUST_ID,
        USER_ID,
        TOTAL,
        METHOD_ID,
        BANK_TRANS,
        RECEIPT_NUMBER
    } = req.body;

    const sql = `
        INSERT INTO orders 
        (ORDER_DATE, CUST_ID, USER_ID, TOTAL, METHOD_ID, BANK_TRANS, RECEIPT_NUMBER)
        VALUES (NOW(), ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [CUST_ID, USER_ID, TOTAL, METHOD_ID, BANK_TRANS, RECEIPT_NUMBER],
        (err, results) => {
            if (err) return res.status(500).json(err);
            res.status(201).json({
                message: 'Order berhasil dibuat',
                ORDER_ID: results.insertId
            });
        }
    );
};
