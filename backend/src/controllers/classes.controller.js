const db = require('../db');

async function getClasses(req, res) {
  try {
    const result = await db.query('SELECT id, name, sort_order FROM classes ORDER BY sort_order ASC');
    res.json(result.rows);
  } catch (err) {
    console.error('Get classes error:', err);
    res.status(500).json({ message: 'Could not load classes' });
  }
}

module.exports = { getClasses };
