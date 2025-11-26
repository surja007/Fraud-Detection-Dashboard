// ML Model Integration
// This is a placeholder for actual ML model integration
// In production, this would call your Python ML service or use a trained model

/**
 * Mock ML prediction function
 * In production, replace with actual model inference
 */
function predictFraud(transactionData) {
  // Mock fraud score calculation based on transaction features
  let fraudScore = 0;

  // Amount-based risk
  if (transactionData.amount > 1000) {
    fraudScore += 0.3;
  }

  // Location-based risk (simplified)
  const highRiskLocations = ['Unknown', 'Nigeria', 'Russia'];
  if (highRiskLocations.some(loc => transactionData.location?.includes(loc))) {
    fraudScore += 0.2;
  }

  // Time-based risk (transactions at odd hours)
  const hour = new Date(transactionData.timestamp).getHours();
  if (hour < 6 || hour > 22) {
    fraudScore += 0.15;
  }

  // Add some randomness for demo
  fraudScore += Math.random() * 0.35;

  // Normalize to 0-1
  fraudScore = Math.min(fraudScore, 1);

  return {
    fraud_score: parseFloat(fraudScore.toFixed(3)),
    is_fraud: fraudScore > 0.7,
    confidence: parseFloat((0.8 + Math.random() * 0.2).toFixed(3)),
    features: {
      amountDeviation: parseFloat((Math.random() * 2).toFixed(2)),
      locationAnomaly: parseFloat(Math.random().toFixed(2)),
      timeAnomaly: parseFloat(Math.random().toFixed(2)),
      deviceAnomaly: parseFloat(Math.random().toFixed(2)),
    },
  };
}

exports.predictSingle = async (req, res) => {
  try {
    const { transactionData } = req.body;

    if (!transactionData) {
      return res.status(400).json({ error: 'Transaction data is required' });
    }

    // In production, call actual ML model API
    // const response = await axios.post(process.env.ML_MODEL_URL, transactionData);
    
    const prediction = predictFraud(transactionData);

    res.json(prediction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.predictBatch = async (req, res) => {
  try {
    const { transactions } = req.body;

    if (!transactions || !Array.isArray(transactions)) {
      return res.status(400).json({ error: 'Transactions array is required' });
    }

    // Process each transaction
    const predictions = transactions.map(txn => predictFraud(txn.transactionData));

    res.json(predictions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getModelMetrics = async (req, res) => {
  try {
    // In production, fetch actual model metrics from ML service
    const metrics = {
      accuracy: 94.5,
      precision: 92.3,
      recall: 89.7,
      f1Score: 90.9,
      lastUpdated: new Date().toISOString(),
    };

    res.json(metrics);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
