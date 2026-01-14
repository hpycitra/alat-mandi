import db from '../config/db.js';

// GET semua kategori
export const getAllCategories = (req, res) => {
    db.query('SELECT * FROM product_categories', (err, results) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json(results);
    });
};

// GET kategori berdasarkan CATEGORY_ID (contoh: AD)
export const getCategoryById = (req, res) => {
    const { id } = req.params;

    db.query(
        'SELECT * FROM product_categories WHERE CATEGORY_ID = ?',
        [id],
        (err, results) => {
            if (err) return res.status(500).json({ message: err.message });

            if (results.length === 0) {
                return res.status(404).json({ message: 'Kategori tidak ditemukan' });
            }

            res.json({
                message: 'Berhasil',
                data: results[0]
            });
        }
    );
};

// POST tambah kategori
export const createCategory = (req, res) => {
    const { CATEGORY_ID, CATEGORY } = req.body;

    db.query(
        'INSERT INTO product_categories (CATEGORY_ID, CATEGORY) VALUES (?, ?)',
        [CATEGORY_ID, CATEGORY],
        (err, results) => {
            if (err) return res.status(500).json({ message: err.message });

            res.status(201).json({
                message: 'Kategori berhasil ditambahkan',
                data: { CATEGORY_ID, CATEGORY }
            });
        }
    );
};

// PUT update kategori
export const updateCategory = (req, res) => {
    const { id } = req.params;
    const { CATEGORY } = req.body;

    db.query(
        'UPDATE product_categories SET CATEGORY = ? WHERE CATEGORY_ID = ?',
        [CATEGORY, id],
        (err, results) => {
            if (err) return res.status(500).json({ message: err.message });

            if (results.affectedRows === 0) {
                return res.status(404).json({ message: 'Kategori tidak ditemukan' });
            }

            res.json({ message: 'Kategori berhasil diupdate' });
        }
    );
};

// DELETE kategori
export const deleteCategory = (req, res) => {
    const { id } = req.params;

    db.query(
        'DELETE FROM product_categories WHERE CATEGORY_ID = ?',
        [id],
        (err, results) => {
            if (err) return res.status(500).json({ message: err.message });

            if (results.affectedRows === 0) {
                return res.status(404).json({ message: 'Kategori tidak ditemukan' });
            }

            res.json({ message: 'Kategori berhasil dihapus' });
        }
    );
};
