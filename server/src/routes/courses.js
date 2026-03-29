const router = require('express').Router();
const pool = require('../db/pool');
const { authenticate, authorize } = require('../middleware/auth');

// GET /api/courses
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT c.*, s.display_name as standard_name
      FROM courses c JOIN standards s ON c.standard_id = s.id
      WHERE c.is_active = true ORDER BY c.standard_id, c.subject
    `);
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: 'Failed to fetch courses' }); }
});

// GET /api/courses/standards
router.get('/standards', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM standards WHERE is_active = true ORDER BY id');
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: 'Failed to fetch standards' }); }
});

// POST /api/courses/enroll
router.post('/enroll', authenticate, async (req, res) => {
  try {
    const { courseId } = req.body;
    const course = await pool.query('SELECT * FROM courses WHERE id = $1', [courseId]);
    if (course.rows.length === 0) return res.status(404).json({ error: 'Course not found' });

    const enrollment = await pool.query(
      `INSERT INTO enrollments (student_id, course_id, academic_year) VALUES ($1, $2, '2025-26') RETURNING *`,
      [req.user.id, courseId]
    );
    await pool.query(
      `INSERT INTO fee_structure (enrollment_id, total_fees, due_date) VALUES ($1, $2, $3)`,
      [enrollment.rows[0].id, course.rows[0].total_fees, '2026-03-31']
    );
    res.status(201).json(enrollment.rows[0]);
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ error: 'Already enrolled' });
    res.status(500).json({ error: 'Enrollment failed' });
  }
});

// GET /api/courses/my-enrollments
router.get('/my-enrollments', authenticate, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT e.*, c.name as course_name, c.subject, s.display_name as standard_name,
             fs.total_fees, fs.amount_paid, fs.remaining_amount, fs.status as fee_status, fs.due_date
      FROM enrollments e
      JOIN courses c ON e.course_id = c.id
      JOIN standards s ON c.standard_id = s.id
      LEFT JOIN fee_structure fs ON e.id = fs.enrollment_id
      WHERE e.student_id = $1 ORDER BY e.created_at DESC
    `, [req.user.id]);
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: 'Failed to fetch enrollments' }); }
});

module.exports = router;
