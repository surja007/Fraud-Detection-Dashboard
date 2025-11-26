const express = require('express');
const router = express.Router();
const alertController = require('../controllers/alertController');
const { authenticate } = require('../middleware/auth');

// All routes require authentication
router.use(authenticate);

// GET /api/alerts - Get all alerts
router.get('/', alertController.getAllAlerts);

// PATCH /api/alerts/:id/read - Mark alert as read
router.patch('/:id/read', alertController.markAsRead);

// PATCH /api/alerts/read-all - Mark all alerts as read
router.patch('/read-all', alertController.markAllAsRead);

module.exports = router;
