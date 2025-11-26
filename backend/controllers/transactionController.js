// Mock transaction data (replace with database queries)
let transactions = [];

exports.getAllTransactions = async (req, res) => {
  try {
    // In production, fetch from database with pagination, filters, etc.
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getTransactionById = async (req, res) => {
  try {
    const { id } = req.params;
    const transaction = transactions.find(t => t.id === id);
    
    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.flagTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const transaction = transactions.find(t => t.id === id);
    
    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    // Update transaction status
    transaction.status = 'flagged';
    transaction.isFraud = true;

    // In production, update database and create alert
    res.json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const transaction = transactions.find(t => t.id === id);
    
    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    transaction.status = status;

    // In production, update database
    res.json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
