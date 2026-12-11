const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { getClasses } = require('../controllers/classes.controller');

router.get('/', verifyToken, getClasses);

module.exports = router;
