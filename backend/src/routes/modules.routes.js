const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { getModulesByProject, getModuleById } = require('../controllers/modules.controller');

router.get('/project/:projectId', verifyToken, getModulesByProject);
router.get('/:id', verifyToken, getModuleById);

module.exports = router;
