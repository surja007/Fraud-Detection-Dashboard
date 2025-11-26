const express = require('express');
const router = express.Router();
const mlController = require('../controllers/mlController');
const { authenticate } = require('../middleware/auth');

// All routes require authentication
router.use(authenticate);

// POST /api/predict - Single prediction
router.post('/', mlController.predictSingle);

// POST /api/predict/batch - Batch predictions
router.post('/batch', mlController.predictBatch);

// GET /api/predict/metrics - Get model metrics
router.get('/metrics', mlController.getModelMetrics);

module.exports = router;
