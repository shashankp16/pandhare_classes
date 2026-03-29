const router = require('express').Router();
const pool = require('../db/pool');
const { authenticate, authorize } = require('../middleware/auth');

// GET /api/announcements
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT a.*, u.first_name || ' ' || u.last_name as published_by_name
      FROM announcements a LEFT JOIN users u ON a.published_by = u.id
      WHERE a.is_published = true ORDER BY a.is_pinned DESC, a.priority DESC, a.published_at DESC
    `);
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: 'Failed to fetch announcements' }); }
});

// POST /api/announcements
router.post('/', authenticate, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const { title, content, type, priority, isPinned, targetStandards } = req.body;
    const result = await pool.query(
      `INSERT INTO announcements (title, content, type, priority, is_pinned, target_standards, published_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [title, content, type || 'general', priority || 0, isPinned || false, targetStandards, req.user.id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: 'Failed to create announcement' }); }
});

// PUT /api/announcements/:id
router.put('/:id', authenticate, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const { title, content, type, priority, isPinned, isPublished } = req.body;
    await pool.query(
      `UPDATE announcements SET title=$1, content=$2, type=$3, priority=$4, is_pinned=$5, is_published=$6, updated_at=NOW() WHERE id=$7`,
      [title, content, type, priority, isPinned, isPublished, req.params.id]
    );
    res.json({ message: 'Announcement updated' });
  } catch (err) { res.status(500).json({ error: 'Failed to update announcement' }); }
});

// DELETE /api/announcements/:id
router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
  try {
    await pool.query('DELETE FROM announcements WHERE id = $1', [req.params.id]);
    res.json({ message: 'Announcement deleted' });
  } catch (err) { res.status(500).json({ error: 'Failed to delete announcement' }); }
});

module.exports = router;
