const express = require('express');
const router = express.Router();
const logController = require('../controllers/logController');
const { authenticate } = require('../middleware/auth');

// All routes require authentication
router.use(authenticate);

// GET /api/logs - Get all activity logs
router.get('/', logController.getAllLogs);

// POST /api/logs - Create new log entry
router.post('/', logController.createLog);

module.exports = router;
