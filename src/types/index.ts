export interface Transaction {
  id: string
  userId: string
  amount: number
  currency: string
  timestamp: string
  location: string
  device: string
  ipAddress: string
  merchantName: string
  category: string
  status: 'completed' | 'pending' | 'flagged' | 'blocked'
  fraudScore: number
  isFraud: boolean
  features?: {
    amountDeviation: number
    locationAnomaly: number
    timeAnomaly: number
    deviceAnomaly: number
  }
}

export interface Alert {
  id: string
  type: 'fraud' | 'anomaly' | 'system'
  severity: 'low' | 'medium' | 'high' | 'critical'
  title: string
  message: string
  timestamp: string
  transactionId?: string
  read: boolean
}

export interface DashboardStats {
  totalTransactions: number
  fraudDetected: number
  accuracy: number
  modelScore: number
  todayTransactions: number
  todayFraud: number
  avgFraudScore: number
  blockedAmount: number
}

export interface ChartData {
  date: string
  transactions: number
  fraud: number
  legitimate: number
}

export interface ModelMetrics {
  accuracy: number
  precision: number
  recall: number
  f1Score: number
}

export interface ActivityLog {
  id: string
  timestamp: string
  userId: string
  action: string
  details: string
  type: 'login' | 'transaction' | 'prediction' | 'flag'
}

export interface PredictionRequest {
  transactionData: Omit<Transaction, 'id' | 'fraudScore' | 'isFraud' | 'status'>
}

export interface PredictionResponse {
  fraud_score: number
  is_fraud: boolean
  confidence: number
  features?: {
    amountDeviation: number
    locationAnomaly: number
    timeAnomaly: number
    deviceAnomaly: number
  }
}
