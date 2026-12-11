const db = require('../db');

// Returns every project under a class. is_enabled is always included so the
// frontend can render a lock icon; students simply can't open a locked
// project's modules (enforced in modules.controller.js), trainers get a
// toggle switch on top of the same list.
async function getProjectsByClass(req, res) {
  const { classId } = req.params;

  try {
    const result = await db.query(
      'SELECT id, class_id, title, sort_order, is_enabled FROM projects WHERE class_id = $1 ORDER BY sort_order ASC',
      [classId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Get projects error:', err);
    res.status(500).json({ message: 'Could not load projects' });
  }
}

// Trainer-only: flips (or explicitly sets) is_enabled for one project.
// Because this writes straight to the projects table, every student sees
// the change the next time they load the project list - no per-student
// bookkeeping needed.
async function toggleProject(req, res) {
  const { id } = req.params;
  const { is_enabled } = req.body; // optional explicit value

  try {
    const current = await db.query('SELECT is_enabled FROM projects WHERE id = $1', [id]);
    if (current.rows.length === 0) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const nextValue = typeof is_enabled === 'boolean' ? is_enabled : !current.rows[0].is_enabled;

    const result = await db.query(
      'UPDATE projects SET is_enabled = $1 WHERE id = $2 RETURNING id, class_id, title, sort_order, is_enabled',
      [nextValue, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Toggle project error:', err);
    res.status(500).json({ message: 'Could not update project' });
  }
}

module.exports = { getProjectsByClass, toggleProject };
