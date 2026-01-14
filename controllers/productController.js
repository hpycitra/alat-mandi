import db from '../config/db.js';

/**
 * GET semua produk
 */
export const getAllProducts = (req, res) => {
    db.query('SELECT * FROM products', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
};

/**
 * GET produk berdasarkan PRODUCT_ID
 */
export const getProductById = (req, res) => {
    const { id } = req.params;

    db.query(
        'SELECT * FROM products WHERE PRODUCT_ID = ?',
        [id],
        (err, results) => {
            if (err) return res.status(500).json(err);
            if (results.length === 0)
                return res.status(404).json({ message: 'Produk tidak ditemukan' });

            res.json(results[0]);
        }
    );
};

/**
 * GET produk berdasarkan CATEGORY_ID
 */
export const getProductsByCategory = (req, res) => {
    const { categoryId } = req.params;

    db.query(
        'SELECT * FROM products WHERE CATEGORY_ID = ?',
        [categoryId],
        (err, results) => {
            if (err) return res.status(500).json(err);

            res.json({
                category_id: categoryId,
                total: results.length,
                products: results
            });
        }
    );
};

/**
 * POST tambah produk
 */
export const createProduct = (req, res) => {
    const {
        PRODUCT_NAME,
        PRICE,
        CATEGORY_ID,
        STOCK,
        CREATED_BY
    } = req.body;

    const sql = `
        INSERT INTO products 
        (PRODUCT_NAME, PRICE, CATEGORY_ID, STOCK, CREATED_AT, CREATED_BY)
        VALUES (?, ?, ?, ?, CURDATE(), ?)
    `;

    db.query(
        sql,
        [PRODUCT_NAME, PRICE, CATEGORY_ID, STOCK, CREATED_BY],
        (err, results) => {
            if (err) return res.status(500).json(err);

            res.status(201).json({
                message: 'Produk berhasil ditambahkan',
                PRODUCT_ID: results.insertId
            });
        }
    );
};

/**
 * PUT update produk
 */
export const updateProduct = (req, res) => {
    const { id } = req.params;
    const {
        PRODUCT_NAME,
        PRICE,
        CATEGORY_ID,
        STOCK,
        UPDATED_BY
    } = req.body;

    const sql = `
        UPDATE products SET
            PRODUCT_NAME = ?,
            PRICE = ?,
            CATEGORY_ID = ?,
            STOCK = ?,
            UPDATED_AT = CURDATE(),
            UPDATED_BY = ?
        WHERE PRODUCT_ID = ?
    `;

    db.query(
        sql,
        [PRODUCT_NAME, PRICE, CATEGORY_ID, STOCK, UPDATED_BY, id],
        (err, results) => {
            if (err) return res.status(500).json(err);
            if (results.affectedRows === 0)
                return res.status(404).json({ message: 'Produk tidak ditemukan' });

            res.json({ message: 'Produk berhasil diupdate' });
        }
    );
};

/**
 * DELETE produk
 */
export const deleteProduct = (req, res) => {
    const { id } = req.params;

    db.query(
        'DELETE FROM products WHERE PRODUCT_ID = ?',
        [id],
        (err, results) => {
            if (err) return res.status(500).json(err);
            if (results.affectedRows === 0)
                return res.status(404).json({ message: 'Produk tidak ditemukan' });

            res.json({ message: 'Produk berhasil dihapus' });
        }
    );
};
