import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Download, Upload, Eye, Flag } from 'lucide-react'
import { useAppSelector, useAppDispatch } from '@/hooks/redux'
import { updateTransaction, setFilters, setPagination } from '@/store/slices/transactionsSlice'
import { addAlert } from '@/store/slices/alertsSlice'
import TransactionModal from '@/components/TransactionModal'
import CSVUploadModal from '@/components/CSVUploadModal'
import { exportToCSV, exportToPDF } from '@/utils/exportUtils'
import { formatCurrency, formatDateTime, getFraudScoreColor, getFraudScoreLabel, getStatusColor } from '@/utils/formatters'
import toast from 'react-hot-toast'
import { Transaction } from '@/types'

const TransactionsPage = () => {
  const dispatch = useAppDispatch()
  const { transactions, filters, pagination } = useAppSelector((state) => state.transactions)
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null)
  const [showUploadModal, setShowUploadModal] = useState(false)

  // Filter transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter((txn) => {
      const matchesSearch = 
        txn.id.toLowerCase().includes(filters.search.toLowerCase()) ||
        txn.userId.toLowerCase().includes(filters.search.toLowerCase()) ||
        txn.merchantName.toLowerCase().includes(filters.search.toLowerCase())

      const matchesStatus = 
        filters.status === 'all' || 
        (filters.status === 'fraud' && txn.isFraud) ||
        (filters.status === 'safe' && !txn.isFraud) ||
        txn.status === filters.status

      const matchesDateFrom = !filters.dateFrom || new Date(txn.timestamp) >= new Date(filters.dateFrom)
      const matchesDateTo = !filters.dateTo || new Date(txn.timestamp) <= new Date(filters.dateTo)

      return matchesSearch && matchesStatus && matchesDateFrom && matchesDateTo
    })
  }, [transactions, filters])

  // Paginate transactions
  const paginatedTransactions = useMemo(() => {
    const start = (pagination.page - 1) * pagination.pageSize
    const end = start + pagination.pageSize
    return filteredTransactions.slice(start, end)
  }, [filteredTransactions, pagination])

  const totalPages = Math.ceil(filteredTransactions.length / pagination.pageSize)

  const handleFlagAsFraud = (transaction: Transaction) => {
    const updated = { ...transaction, status: 'flagged' as const, isFraud: true }
    dispatch(updateTransaction(updated))
    
    // Add alert
    dispatch(addAlert({
      id: `ALERT${Date.now()}`,
      type: 'fraud',
      severity: 'high',
      title: 'Transaction Flagged',
      message: `Transaction ${transaction.id} has been manually flagged as fraud`,
      timestamp: new Date().toISOString(),
      transactionId: transaction.id,
      read: false,
    }))

    toast.success('Transaction flagged as fraud')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Transactions</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {filteredTransactions.length} transactions found
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowUploadModal(true)}
            className="btn-secondary flex items-center space-x-2"
          >
            <Upload className="w-4 h-4" />
            <span>Import CSV</span>
          </button>
          <button
            onClick={() => exportToCSV(filteredTransactions)}
            className="btn-secondary flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => exportToPDF(filteredTransactions)}
            className="btn-primary flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => dispatch(setFilters({ search: e.target.value }))}
                className="input-field pl-10"
                placeholder="Search by ID, User ID, or Merchant..."
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Status</label>
            <select
              value={filters.status}
              onChange={(e) => dispatch(setFilters({ status: e.target.value }))}
              className="input-field"
            >
              <option value="all">All</option>
              <option value="fraud">Fraud</option>
              <option value="safe">Safe</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="flagged">Flagged</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Page Size</label>
            <select
              value={pagination.pageSize}
              onChange={(e) => dispatch(setPagination({ pageSize: Number(e.target.value), page: 1 }))}
              className="input-field"
            >
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">ID</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Date</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Amount</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Merchant</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Location</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Fraud Score</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedTransactions.map((txn) => (
                <tr key={txn.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="py-3 px-4 text-sm font-medium">{txn.id}</td>
                  <td className="py-3 px-4 text-sm">{formatDateTime(txn.timestamp)}</td>
                  <td className="py-3 px-4 text-sm font-medium">{formatCurrency(txn.amount)}</td>
                  <td className="py-3 px-4 text-sm">{txn.merchantName}</td>
                  <td className="py-3 px-4 text-sm">{txn.location}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getFraudScoreColor(txn.fraudScore)}`}>
                      {getFraudScoreLabel(txn.fraudScore)} ({(txn.fraudScore * 100).toFixed(1)}%)
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(txn.status)}`}>
                      {txn.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setSelectedTransaction(txn)}
                        className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {!txn.isFraud && (
                        <button
                          onClick={() => handleFlagAsFraud(txn)}
                          className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded text-red-600"
                          title="Flag as Fraud"
                        >
                          <Flag className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 dark:border-gray-700">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Showing {((pagination.page - 1) * pagination.pageSize) + 1} to {Math.min(pagination.page * pagination.pageSize, filteredTransactions.length)} of {filteredTransactions.length} results
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => dispatch(setPagination({ page: pagination.page - 1 }))}
              disabled={pagination.page === 1}
              className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="text-sm">
              Page {pagination.page} of {totalPages}
            </span>
            <button
              onClick={() => dispatch(setPagination({ page: pagination.page + 1 }))}
              disabled={pagination.page >= totalPages}
              className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </motion.div>

      {/* Modals */}
      {selectedTransaction && (
        <TransactionModal
          transaction={selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
        />
      )}

      {showUploadModal && (
        <CSVUploadModal onClose={() => setShowUploadModal(false)} />
      )}
    </div>
  )
}

export default TransactionsPage
