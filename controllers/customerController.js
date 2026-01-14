import db from '../config/db.js';

// GET semua customer
export const getAllCustomers = (req, res) => {
    db.query('SELECT * FROM customers', (err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }
        res.json(results);
    });
};

// GET customer berdasarkan ID
export const getCustomerById = (req, res) => {
    const { id } = req.params;

    db.query(
        'SELECT * FROM customers WHERE id = ?',
        [id],
        (err, results) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (results.length === 0) {
                return res.status(404).json({ message: 'Customer tidak ditemukan' });
            }

            res.json({
                message: 'Berhasil',
                data: results[0]
            });
        }
    );
};

// POST tambah customer
export const createCustomer = (req, res) => {
    const { name, email, phone } = req.body;

    db.query(
        'INSERT INTO customers (name, email, phone) VALUES (?, ?, ?)',
        [name, email, phone],
        (err, results) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            res.status(201).json({
                message: 'Customer berhasil ditambahkan',
                data: {
                    id: results.insertId,
                    name,
                    email,
                    phone
                }
            });
        }
    );
};

// PUT update customer
export const updateCustomer = (req, res) => {
    const { id } = req.params;
    const { name, email, phone } = req.body;

    db.query(
        'UPDATE customers SET name = ?, email = ?, phone = ? WHERE id = ?',
        [name, email, phone, id],
        (err, results) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (results.affectedRows === 0) {
                return res.status(404).json({ message: 'Customer tidak ditemukan' });
            }

            res.json({
                message: 'Customer berhasil diupdate'
            });
        }
    );
};

// DELETE customer
export const deleteCustomer = (req, res) => {
    const { id } = req.params;

    db.query(
        'DELETE FROM customers WHERE id = ?',
        [id],
        (err, results) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (results.affectedRows === 0) {
                return res.status(404).json({ message: 'Customer tidak ditemukan' });
            }

            res.json({
                message: 'Customer berhasil dihapus'
            });
        }
    );
};
