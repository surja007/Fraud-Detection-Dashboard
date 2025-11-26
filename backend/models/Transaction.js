const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  currency: {
    type: String,
    default: 'USD',
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true,
  },
  location: {
    type: String,
    required: true,
  },
  device: {
    type: String,
    required: true,
  },
  ipAddress: {
    type: String,
    required: true,
  },
  merchantName: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['completed', 'pending', 'flagged', 'blocked'],
    default: 'completed',
  },
  fraudScore: {
    type: Number,
    min: 0,
    max: 1,
    required: true,
  },
  isFraud: {
    type: Boolean,
    default: false,
    index: true,
  },
  features: {
    amountDeviation: Number,
    locationAnomaly: Number,
    timeAnomaly: Number,
    deviceAnomaly: Number,
  },
}, {
  timestamps: true,
});

// Indexes for better query performance
transactionSchema.index({ userId: 1, timestamp: -1 });
transactionSchema.index({ isFraud: 1, timestamp: -1 });
transactionSchema.index({ status: 1 });

module.exports = mongoose.model('Transaction', transactionSchema);
