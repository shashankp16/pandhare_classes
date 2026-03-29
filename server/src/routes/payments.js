const router = require('express').Router();
const pool = require('../db/pool');
const { authenticate, authorize } = require('../middleware/auth');

// GET /api/payments - Admin: all payments, Student: own payments
router.get('/', authenticate, async (req, res) => {
  try {
    let query = `
      SELECT p.*, u.first_name, u.last_name, u.email,
             c.name as course_name, s.display_name as standard_name
      FROM payments p
      JOIN users u ON p.student_id = u.id
      LEFT JOIN enrollments e ON p.enrollment_id = e.id
      LEFT JOIN courses c ON e.course_id = c.id
      LEFT JOIN standards s ON c.standard_id = s.id
    `;
    if (req.user.role === 'student') {
      query += ' WHERE p.student_id = $1';
      const result = await pool.query(query + ' ORDER BY p.payment_date DESC', [req.user.id]);
      return res.json(result.rows);
    }
    const result = await pool.query(query + ' ORDER BY p.payment_date DESC');
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: 'Failed to fetch payments' }); }
});

// GET /api/payments/fees - Get fee status for a student
router.get('/fees', authenticate, async (req, res) => {
  try {
    const studentId = req.query.studentId || req.user.id;
    const result = await pool.query(`
      SELECT fs.*, e.student_id, c.name as course_name, c.subject, s.display_name as standard_name
      FROM fee_structure fs
      JOIN enrollments e ON fs.enrollment_id = e.id
      JOIN courses c ON e.course_id = c.id
      JOIN standards s ON c.standard_id = s.id
      WHERE e.student_id = $1
    `, [studentId]);
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: 'Failed to fetch fees' }); }
});

// GET /api/payments/pending - Admin: all pending fees
router.get('/pending', authenticate, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT fs.*, e.student_id, u.first_name, u.last_name, u.email, u.phone,
             c.name as course_name, s.display_name as standard_name
      FROM fee_structure fs
      JOIN enrollments e ON fs.enrollment_id = e.id
      JOIN users u ON e.student_id = u.id
      JOIN courses c ON e.course_id = c.id
      JOIN standards s ON c.standard_id = s.id
      WHERE fs.status != 'paid'
      ORDER BY fs.due_date ASC
    `);
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: 'Failed to fetch pending fees' }); }
});

// POST /api/payments - Record a payment (admin)
router.post('/', authenticate, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const { studentId, enrollmentId, amount, paymentMethod, notes } = req.body;
    const payment = await pool.query(
      `INSERT INTO payments (student_id, enrollment_id, amount, payment_method, notes, recorded_by, receipt_number)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [studentId, enrollmentId, amount, paymentMethod || 'cash', notes, req.user.id, `RCP-${Date.now()}`]
    );
    // Update fee structure
    await pool.query(`
      UPDATE fee_structure SET
        amount_paid = amount_paid + $1,
        last_payment_date = CURRENT_DATE,
        status = CASE WHEN amount_paid + $1 >= total_fees THEN 'paid' ELSE 'partial' END,
        updated_at = NOW()
      WHERE enrollment_id = $2
    `, [amount, enrollmentId]);
    res.status(201).json(payment.rows[0]);
  } catch (err) {
    console.error('Payment error:', err);
    res.status(500).json({ error: 'Payment recording failed' });
  }
});

module.exports = router;
