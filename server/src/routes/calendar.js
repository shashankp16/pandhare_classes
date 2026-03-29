const router = require('express').Router();
const pool = require('../db/pool');
const { authenticate, authorize } = require('../middleware/auth');

// GET /api/calendar
router.get('/', async (req, res) => {
  try {
    const { standardId, month, year } = req.query;
    let query = 'SELECT * FROM calendar_events WHERE 1=1';
    const params = [];
    if (standardId) { params.push(standardId); query += ` AND (standard_id = $${params.length} OR standard_id IS NULL)`; }
    if (month && year) {
      params.push(parseInt(month), parseInt(year));
      query += ` AND (EXTRACT(MONTH FROM start_date) = $${params.length - 1} AND EXTRACT(YEAR FROM start_date) = $${params.length})`;
    }
    query += ' ORDER BY start_date ASC';
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: 'Failed to fetch events' }); }
});

// POST /api/calendar
router.post('/', authenticate, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const { title, description, eventType, startDate, endDate, standardId, color } = req.body;
    const result = await pool.query(
      `INSERT INTO calendar_events (title, description, event_type, start_date, end_date, standard_id, color, created_by)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [title, description, eventType, startDate, endDate, standardId, color || '#6366f1', req.user.id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: 'Failed to create event' }); }
});

// DELETE /api/calendar/:id
router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
  try {
    await pool.query('DELETE FROM calendar_events WHERE id = $1', [req.params.id]);
    res.json({ message: 'Event deleted' });
  } catch (err) { res.status(500).json({ error: 'Failed to delete event' }); }
});

module.exports = router;
