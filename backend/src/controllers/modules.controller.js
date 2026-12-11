const db = require('../db');

// Students can only see the module list/content once the trainer has
// enabled the parent project. Trainers can always see it (so they know
// what they're enabling).
async function getModulesByProject(req, res) {
  const { projectId } = req.params;

  try {
    const projectResult = await db.query('SELECT id, title, is_enabled FROM projects WHERE id = $1', [projectId]);
    const project = projectResult.rows[0];

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    if (!project.is_enabled && req.user.role === 'student') {
      return res.status(403).json({ message: 'This project is locked. Ask your trainer to enable it.' });
    }

    const modulesResult = await db.query(
      'SELECT id, project_id, title, sort_order FROM modules WHERE project_id = $1 ORDER BY sort_order ASC',
      [projectId]
    );

    res.json({ project, modules: modulesResult.rows });
  } catch (err) {
    console.error('Get modules error:', err);
    res.status(500).json({ message: 'Could not load modules' });
  }
}

async function getModuleById(req, res) {
  const { id } = req.params;

  try {
    const result = await db.query(
      `SELECT m.id, m.project_id, m.title, m.content, m.sort_order,
              p.title AS project_title, p.is_enabled
       FROM modules m
       JOIN projects p ON p.id = m.project_id
       WHERE m.id = $1`,
      [id]
    );

    const module_ = result.rows[0];
    if (!module_) {
      return res.status(404).json({ message: 'Module not found' });
    }

    if (!module_.is_enabled && req.user.role === 'student') {
      return res.status(403).json({ message: 'This module is locked. Ask your trainer to enable it.' });
    }

    res.json(module_);
  } catch (err) {
    console.error('Get module error:', err);
    res.status(500).json({ message: 'Could not load module' });
  }
}

module.exports = { getModulesByProject, getModuleById };
