import { motion } from 'framer-motion'
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  ScatterChart,
  Scatter,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { TrendingUp, MapPin, Clock, Smartphone } from 'lucide-react'
import { mockTransactions, mockChartData } from '@/data/mockData'

const AnalyticsPage = () => {
  // Category distribution
  const categoryData = mockTransactions.reduce((acc, txn) => {
    const existing = acc.find(item => item.category === txn.category)
    if (existing) {
      existing.total += 1
      if (txn.isFraud) existing.fraud += 1
    } else {
      acc.push({
        category: txn.category,
        total: 1,
        fraud: txn.isFraud ? 1 : 0,
      })
    }
    return acc
  }, [] as Array<{ category: string; total: number; fraud: number }>)

  // Location heatmap data
  const locationData = mockTransactions.reduce((acc, txn) => {
    const existing = acc.find(item => item.location === txn.location)
    if (existing) {
      existing.count += 1
      if (txn.isFraud) existing.fraudCount += 1
    } else {
      acc.push({
        location: txn.location,
        count: 1,
        fraudCount: txn.isFraud ? 1 : 0,
      })
    }
    return acc
  }, [] as Array<{ location: string; count: number; fraudCount: number }>)
    .sort((a, b) => b.count - a.count)
    .slice(0, 8)

  // Amount vs Fraud Score scatter
  const scatterData = mockTransactions
    .filter(t => t.isFraud)
    .slice(0, 50)
    .map(t => ({
      amount: t.amount,
      fraudScore: t.fraudScore * 100,
    }))

  // Hourly pattern
  const hourlyData = Array.from({ length: 24 }, (_, hour) => {
    const hourTransactions = mockTransactions.filter(t => {
      const txnHour = new Date(t.timestamp).getHours()
      return txnHour === hour
    })
    return {
      hour: `${hour}:00`,
      transactions: hourTransactions.length,
      fraud: hourTransactions.filter(t => t.isFraud).length,
    }
  })

  // Feature importance (mock SHAP values)
  const featureImportance = [
    { feature: 'Amount Deviation', importance: 0.35 },
    { feature: 'Location Anomaly', importance: 0.28 },
    { feature: 'Time Pattern', importance: 0.18 },
    { feature: 'Device Change', importance: 0.12 },
    { feature: 'Merchant Risk', importance: 0.07 },
  ]

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Analytics</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Deep dive into fraud patterns and model insights
        </p>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6"
        >
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="w-5 h-5 text-primary-600" />
            <h3 className="text-lg font-bold">Fraud by Category</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="category" 
                stroke="#9ca3af"
                tick={{ fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Legend />
              <Bar dataKey="total" fill="#3b82f6" name="Total" />
              <Bar dataKey="fraud" fill="#ef4444" name="Fraud" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Location Heatmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6"
        >
          <div className="flex items-center space-x-2 mb-4">
            <MapPin className="w-5 h-5 text-primary-600" />
            <h3 className="text-lg font-bold">Transaction Locations</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={locationData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis type="number" stroke="#9ca3af" tick={{ fontSize: 12 }} />
              <YAxis 
                type="category" 
                dataKey="location" 
                stroke="#9ca3af"
                tick={{ fontSize: 12 }}
                width={100}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Legend />
              <Bar dataKey="count" fill="#10b981" name="Total" />
              <Bar dataKey="fraudCount" fill="#ef4444" name="Fraud" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Hourly Pattern */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6"
        >
          <div className="flex items-center space-x-2 mb-4">
            <Clock className="w-5 h-5 text-primary-600" />
            <h3 className="text-lg font-bold">Hourly Transaction Pattern</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="hour" 
                stroke="#9ca3af"
                tick={{ fontSize: 10 }}
                interval={2}
              />
              <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="transactions" 
                stroke="#3b82f6" 
                strokeWidth={2}
                name="Total"
              />
              <Line 
                type="monotone" 
                dataKey="fraud" 
                stroke="#ef4444" 
                strokeWidth={2}
                name="Fraud"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Amount vs Fraud Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="w-5 h-5 text-primary-600" />
            <h3 className="text-lg font-bold">Amount vs Fraud Score</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                type="number" 
                dataKey="amount" 
                name="Amount" 
                stroke="#9ca3af"
                tick={{ fontSize: 12 }}
                label={{ value: 'Amount ($)', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                type="number" 
                dataKey="fraudScore" 
                name="Fraud Score" 
                stroke="#9ca3af"
                tick={{ fontSize: 12 }}
                label={{ value: 'Fraud Score (%)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Scatter data={scatterData} fill="#ef4444" />
            </ScatterChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Feature Importance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-6"
      >
        <div className="flex items-center space-x-2 mb-6">
          <Smartphone className="w-5 h-5 text-primary-600" />
          <h3 className="text-lg font-bold">Feature Importance (SHAP Values)</h3>
        </div>
        <div className="space-y-4">
          {featureImportance.map((item, index) => (
            <div key={item.feature}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">{item.feature}</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {(item.importance * 100).toFixed(0)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className="h-3 rounded-full transition-all duration-500"
                  style={{ 
                    width: `${item.importance * 100}%`,
                    backgroundColor: COLORS[index % COLORS.length]
                  }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-sm text-blue-800 dark:text-blue-300">
            <strong>Note:</strong> Feature importance shows which factors contribute most to fraud detection. 
            Higher values indicate stronger influence on the model's predictions.
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default AnalyticsPage
