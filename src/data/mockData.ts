import { Transaction, Alert, DashboardStats, ChartData, ModelMetrics, ActivityLog } from '@/types'

// Generate mock transactions
export const generateMockTransactions = (count: number = 100): Transaction[] => {
  const transactions: Transaction[] = []
  const locations = ['New York, US', 'London, UK', 'Tokyo, JP', 'Sydney, AU', 'Paris, FR', 'Berlin, DE', 'Mumbai, IN', 'Toronto, CA']
  const devices = ['iPhone 14', 'Samsung Galaxy S23', 'MacBook Pro', 'Windows PC', 'iPad Pro', 'Android Tablet']
  const merchants = ['Amazon', 'Walmart', 'Target', 'Best Buy', 'Apple Store', 'Starbucks', 'McDonald\'s', 'Shell Gas']
  const categories = ['Shopping', 'Food', 'Gas', 'Electronics', 'Entertainment', 'Travel', 'Healthcare']

  for (let i = 0; i < count; i++) {
    const fraudScore = Math.random()
    const isFraud = fraudScore > 0.7
    const amount = isFraud ? Math.random() * 5000 + 1000 : Math.random() * 500 + 10

    transactions.push({
      id: `TXN${String(i + 1).padStart(6, '0')}`,
      userId: `USER${Math.floor(Math.random() * 1000)}`,
      amount: parseFloat(amount.toFixed(2)),
      currency: 'USD',
      timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      location: locations[Math.floor(Math.random() * locations.length)],
      device: devices[Math.floor(Math.random() * devices.length)],
      ipAddress: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      merchantName: merchants[Math.floor(Math.random() * merchants.length)],
      category: categories[Math.floor(Math.random() * categories.length)],
      status: isFraud ? (Math.random() > 0.5 ? 'flagged' : 'blocked') : 'completed',
      fraudScore: parseFloat(fraudScore.toFixed(3)),
      isFraud,
      features: {
        amountDeviation: parseFloat((Math.random() * 2).toFixed(2)),
        locationAnomaly: parseFloat((Math.random()).toFixed(2)),
        timeAnomaly: parseFloat((Math.random()).toFixed(2)),
        deviceAnomaly: parseFloat((Math.random()).toFixed(2)),
      },
    })
  }

  return transactions.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
}

export const mockTransactions = generateMockTransactions(100)

// Generate mock alerts
export const generateMockAlerts = (): Alert[] => {
  const alerts: Alert[] = []
  const fraudTransactions = mockTransactions.filter(t => t.isFraud).slice(0, 20)

  fraudTransactions.forEach((txn, i) => {
    alerts.push({
      id: `ALERT${String(i + 1).padStart(6, '0')}`,
      type: txn.fraudScore > 0.9 ? 'fraud' : 'anomaly',
      severity: txn.fraudScore > 0.9 ? 'critical' : txn.fraudScore > 0.8 ? 'high' : 'medium',
      title: `Suspicious Transaction Detected`,
      message: `Transaction ${txn.id} flagged with fraud score ${(txn.fraudScore * 100).toFixed(1)}%. Amount: $${txn.amount}`,
      timestamp: txn.timestamp,
      transactionId: txn.id,
      read: Math.random() > 0.5,
    })
  })

  return alerts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
}

export const mockAlerts = generateMockAlerts()

// Dashboard stats
export const mockDashboardStats: DashboardStats = {
  totalTransactions: mockTransactions.length,
  fraudDetected: mockTransactions.filter(t => t.isFraud).length,
  accuracy: 94.5,
  modelScore: 0.92,
  todayTransactions: mockTransactions.filter(t => {
    const today = new Date()
    const txnDate = new Date(t.timestamp)
    return txnDate.toDateString() === today.toDateString()
  }).length,
  todayFraud: mockTransactions.filter(t => {
    const today = new Date()
    const txnDate = new Date(t.timestamp)
    return txnDate.toDateString() === today.toDateString() && t.isFraud
  }).length,
  avgFraudScore: mockTransactions.reduce((sum, t) => sum + t.fraudScore, 0) / mockTransactions.length,
  blockedAmount: mockTransactions.filter(t => t.status === 'blocked').reduce((sum, t) => sum + t.amount, 0),
}

// Chart data
export const generateChartData = (): ChartData[] => {
  const data: ChartData[] = []
  for (let i = 29; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]

    const dayTransactions = mockTransactions.filter(t => t.timestamp.startsWith(dateStr))
    const fraud = dayTransactions.filter(t => t.isFraud).length
    const legitimate = dayTransactions.length - fraud

    data.push({
      date: dateStr,
      transactions: dayTransactions.length,
      fraud,
      legitimate,
    })
  }
  return data
}

export const mockChartData = generateChartData()

// Model metrics
export const mockModelMetrics: ModelMetrics = {
  accuracy: 94.5,
  precision: 92.3,
  recall: 89.7,
  f1Score: 90.9,
}

// Activity logs
export const generateMockLogs = (): ActivityLog[] => {
  const logs: ActivityLog[] = []
  const actions = [
    'User logged in',
    'Transaction flagged as fraud',
    'ML model prediction executed',
    'Transaction status updated',
    'Alert generated',
  ]

  for (let i = 0; i < 50; i++) {
    logs.push({
      id: `LOG${String(i + 1).padStart(6, '0')}`,
      timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      userId: `USER${Math.floor(Math.random() * 100)}`,
      action: actions[Math.floor(Math.random() * actions.length)],
      details: `Action performed successfully`,
      type: ['login', 'transaction', 'prediction', 'flag'][Math.floor(Math.random() * 4)] as any,
    })
  }

  return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
}

export const mockActivityLogs = generateMockLogs()
