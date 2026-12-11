const express = require('express');
const router = express.Router();
const { verifyToken, requireRole } = require('../middleware/auth');
const { getProjectsByClass, toggleProject } = require('../controllers/projects.controller');

router.get('/class/:classId', verifyToken, getProjectsByClass);
router.patch('/:id/toggle', verifyToken, requireRole('trainer'), toggleProject);

module.exports = router;
