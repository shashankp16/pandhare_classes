const router = require('express').Router();
const pool = require('../db/pool');
const { authenticate, authorize } = require('../middleware/auth');

// GET /api/analytics/summary
router.get('/summary', authenticate, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const [students, enrollments, payments, pending] = await Promise.all([
      pool.query("SELECT COUNT(*) as count FROM users WHERE role='student' AND is_active=true"),
      pool.query("SELECT COUNT(*) as count FROM enrollments WHERE status='active'"),
      pool.query("SELECT COALESCE(SUM(amount),0) as total FROM payments WHERE status='completed'"),
      pool.query("SELECT COALESCE(SUM(remaining_amount),0) as total FROM fee_structure WHERE status != 'paid'"),
    ]);
    res.json({
      totalStudents: parseInt(students.rows[0].count),
      activeEnrollments: parseInt(enrollments.rows[0].count),
      totalRevenue: parseFloat(payments.rows[0].total),
      pendingFees: parseFloat(pending.rows[0].total),
    });
  } catch (err) { res.status(500).json({ error: 'Failed to fetch analytics' }); }
});

// GET /api/analytics/by-standard
router.get('/by-standard', authenticate, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT s.display_name as standard, COUNT(DISTINCT e.student_id) as students,
             COALESCE(SUM(fs.total_fees),0) as total_fees, COALESCE(SUM(fs.amount_paid),0) as collected
      FROM standards s
      LEFT JOIN courses c ON s.id = c.standard_id
      LEFT JOIN enrollments e ON c.id = e.course_id AND e.status = 'active'
      LEFT JOIN fee_structure fs ON e.id = fs.enrollment_id
      GROUP BY s.id, s.display_name ORDER BY s.id
    `);
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: 'Failed to fetch analytics' }); }
});

module.exports = router;
