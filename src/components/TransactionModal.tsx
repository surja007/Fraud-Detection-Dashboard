import { motion } from 'framer-motion'
import { X, MapPin, Smartphone, Globe, CreditCard, Calendar, User } from 'lucide-react'
import { Transaction } from '@/types'
import { formatCurrency, formatDateTime, getFraudScoreColor, getFraudScoreLabel } from '@/utils/formatters'

interface TransactionModalProps {
  transaction: Transaction
  onClose: () => void
}

const TransactionModal = ({ transaction, onClose }: TransactionModalProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold">Transaction Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Fraud Score Badge */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Transaction ID</p>
              <p className="text-xl font-bold">{transaction.id}</p>
            </div>
            <div className={`px-4 py-2 rounded-lg text-center ${getFraudScoreColor(transaction.fraudScore)}`}>
              <p className="text-sm font-medium">{getFraudScoreLabel(transaction.fraudScore)}</p>
              <p className="text-2xl font-bold">{(transaction.fraudScore * 100).toFixed(1)}%</p>
            </div>
          </div>

          {/* Transaction Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3">
              <CreditCard className="w-5 h-5 text-gray-400 mt-1" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Amount</p>
                <p className="text-lg font-bold">{formatCurrency(transaction.amount, transaction.currency)}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Calendar className="w-5 h-5 text-gray-400 mt-1" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Date & Time</p>
                <p className="text-lg font-medium">{formatDateTime(transaction.timestamp)}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <User className="w-5 h-5 text-gray-400 mt-1" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">User ID</p>
                <p className="text-lg font-medium">{transaction.userId}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <CreditCard className="w-5 h-5 text-gray-400 mt-1" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Merchant</p>
                <p className="text-lg font-medium">{transaction.merchantName}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-gray-400 mt-1" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Location</p>
                <p className="text-lg font-medium">{transaction.location}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Smartphone className="w-5 h-5 text-gray-400 mt-1" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Device</p>
                <p className="text-lg font-medium">{transaction.device}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Globe className="w-5 h-5 text-gray-400 mt-1" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">IP Address</p>
                <p className="text-lg font-medium">{transaction.ipAddress}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <CreditCard className="w-5 h-5 text-gray-400 mt-1" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Category</p>
                <p className="text-lg font-medium">{transaction.category}</p>
              </div>
            </div>
          </div>

          {/* Feature Analysis */}
          {transaction.features && (
            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <h3 className="text-lg font-bold mb-4">Anomaly Analysis</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Amount Deviation</p>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full"
                        style={{ width: `${Math.min(transaction.features.amountDeviation * 50, 100)}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{transaction.features.amountDeviation.toFixed(2)}</span>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Location Anomaly</p>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div
                        className="bg-yellow-600 h-2 rounded-full"
                        style={{ width: `${transaction.features.locationAnomaly * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{transaction.features.locationAnomaly.toFixed(2)}</span>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Time Anomaly</p>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div
                        className="bg-orange-600 h-2 rounded-full"
                        style={{ width: `${transaction.features.timeAnomaly * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{transaction.features.timeAnomaly.toFixed(2)}</span>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Device Anomaly</p>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div
                        className="bg-red-600 h-2 rounded-full"
                        style={{ width: `${transaction.features.deviceAnomaly * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{transaction.features.deviceAnomaly.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default TransactionModal
