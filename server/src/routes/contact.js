const router = require('express').Router();
const pool = require('../db/pool');

// POST /api/contact
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, subject, message, inquiryType } = req.body;
    if (!name || !message) return res.status(400).json({ error: 'Name and message are required' });
    const result = await pool.query(
      `INSERT INTO contact_inquiries (name, email, phone, subject, message, inquiry_type)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [name, email, phone, subject, message, inquiryType || 'general']
    );
    res.status(201).json({ message: 'Inquiry submitted successfully', inquiry: result.rows[0] });
  } catch (err) { res.status(500).json({ error: 'Failed to submit inquiry' }); }
});

// GET /api/contact - Admin only
const { authenticate, authorize } = require('../middleware/auth');
router.get('/', authenticate, authorize('admin'), async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM contact_inquiries ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: 'Failed to fetch inquiries' }); }
});

module.exports = router;
