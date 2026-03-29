const router = require('express').Router();
const pool = require('../db/pool');
const { authenticate, authorize } = require('../middleware/auth');

// GET /api/progress - Student: own progress, Admin: all or by student
router.get('/', authenticate, async (req, res) => {
  try {
    const studentId = req.user.role === 'student' ? req.user.id : req.query.studentId;
    let query = `
      SELECT pr.*, c.name as course_name, c.subject, s.display_name as standard_name
      FROM progress_reports pr
      JOIN courses c ON pr.course_id = c.id
      JOIN standards s ON c.standard_id = s.id
    `;
    const params = [];
    if (studentId) { params.push(studentId); query += ` WHERE pr.student_id = $1`; }
    query += ' ORDER BY pr.exam_date DESC';
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: 'Failed to fetch progress' }); }
});

// POST /api/progress
router.post('/', authenticate, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const { studentId, courseId, examName, examDate, marksObtained, totalMarks, grade, remarks } = req.body;
    const result = await pool.query(
      `INSERT INTO progress_reports (student_id, course_id, exam_name, exam_date, marks_obtained, total_marks, grade, remarks, recorded_by)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [studentId, courseId, examName, examDate, marksObtained, totalMarks || 100, grade, remarks, req.user.id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: 'Failed to add progress' }); }
});

module.exports = router;
