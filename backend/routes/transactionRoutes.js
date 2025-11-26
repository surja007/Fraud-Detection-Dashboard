const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const { authenticate } = require('../middleware/auth');

// All routes require authentication
router.use(authenticate);

// GET /api/transactions - Get all transactions
router.get('/', transactionController.getAllTransactions);

// GET /api/transactions/:id - Get transaction by ID
router.get('/:id', transactionController.getTransactionById);

// POST /api/transactions/:id/flag - Flag transaction as fraud
router.post('/:id/flag', transactionController.flagTransaction);

// PATCH /api/transactions/:id - Update transaction status
router.patch('/:id', transactionController.updateTransaction);

module.exports = router;
