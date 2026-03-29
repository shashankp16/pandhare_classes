const router = require('express').Router();
const pool = require('../db/pool');
const { authenticate, authorize } = require('../middleware/auth');

// GET /api/students - Get all students (admin only)
router.get('/', authenticate, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const { standard, search } = req.query;
    let query = `
      SELECT u.id, u.email, u.first_name, u.last_name, u.phone, u.is_active, u.created_at,
             sp.standard_id, sp.parent_name, sp.parent_phone, sp.school_name, sp.admission_date,
             s.display_name as standard_name
      FROM users u
      LEFT JOIN student_profiles sp ON u.id = sp.user_id
      LEFT JOIN standards s ON sp.standard_id = s.id
      WHERE u.role = 'student'
    `;
    const params = [];
    if (standard) { params.push(standard); query += ` AND sp.standard_id = $${params.length}`; }
    if (search) { params.push(`%${search}%`); query += ` AND (u.first_name ILIKE $${params.length} OR u.last_name ILIKE $${params.length} OR u.email ILIKE $${params.length})`; }
    query += ' ORDER BY u.created_at DESC';
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// GET /api/students/:id
router.get('/:id', authenticate, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT u.id, u.email, u.first_name, u.last_name, u.phone, u.is_active,
             sp.*, s.display_name as standard_name
      FROM users u
      LEFT JOIN student_profiles sp ON u.id = sp.user_id
      LEFT JOIN standards s ON sp.standard_id = s.id
      WHERE u.id = $1 AND u.role = 'student'
    `, [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Student not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch student' });
  }
});

// PUT /api/students/:id
router.put('/:id', authenticate, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const { firstName, lastName, phone, standardId, parentName, parentPhone, schoolName, isActive } = req.body;
    await pool.query(
      'UPDATE users SET first_name=$1, last_name=$2, phone=$3, is_active=$4, updated_at=NOW() WHERE id=$5',
      [firstName, lastName, phone, isActive !== false, req.params.id]
    );
    await pool.query(
      `INSERT INTO student_profiles (user_id, standard_id, parent_name, parent_phone, school_name)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (user_id) DO UPDATE SET standard_id=$2, parent_name=$3, parent_phone=$4, school_name=$5, updated_at=NOW()`,
      [req.params.id, standardId, parentName, parentPhone, schoolName]
    );
    res.json({ message: 'Student updated' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update student' });
  }
});

// DELETE /api/students/:id
router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
  try {
    await pool.query('UPDATE users SET is_active = false WHERE id = $1', [req.params.id]);
    res.json({ message: 'Student deactivated' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete student' });
  }
});

module.exports = router;
