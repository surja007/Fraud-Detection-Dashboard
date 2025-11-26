import { motion } from 'framer-motion'
import { Bell, CheckCheck, AlertTriangle, Info, AlertCircle } from 'lucide-react'
import { useAppSelector, useAppDispatch } from '@/hooks/redux'
import { markAsRead, markAllAsRead } from '@/store/slices/alertsSlice'
import { formatRelativeTime, getSeverityColor } from '@/utils/formatters'
import { useState } from 'react'

const AlertsPage = () => {
  const dispatch = useAppDispatch()
  const { alerts, unreadCount } = useAppSelector((state) => state.alerts)
  const [filter, setFilter] = useState<'all' | 'unread'>('all')

  const filteredAlerts = filter === 'unread' ? alerts.filter(a => !a.read) : alerts

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertCircle className="w-5 h-5" />
      case 'high':
        return <AlertTriangle className="w-5 h-5" />
      case 'medium':
        return <Info className="w-5 h-5" />
      default:
        return <Bell className="w-5 h-5" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Alerts</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {unreadCount} unread alert{unreadCount !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'unread'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            Unread ({unreadCount})
          </button>
          {unreadCount > 0 && (
            <button
              onClick={() => dispatch(markAllAsRead())}
              className="btn-secondary flex items-center space-x-2"
            >
              <CheckCheck className="w-4 h-4" />
              <span>Mark All Read</span>
            </button>
          )}
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-12 text-center"
          >
            <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">No alerts</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {filter === 'unread' ? 'All caught up! No unread alerts.' : 'No alerts to display.'}
            </p>
          </motion.div>
        ) : (
          filteredAlerts.map((alert, index) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`glass-card p-6 cursor-pointer hover:shadow-lg transition-shadow ${
                !alert.read ? 'border-l-4 border-primary-600' : ''
              }`}
              onClick={() => !alert.read && dispatch(markAsRead(alert.id))}
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg ${getSeverityColor(alert.severity)}`}>
                  {getSeverityIcon(alert.severity)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold">{alert.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 mt-1">{alert.message}</p>
                    </div>
                    {!alert.read && (
                      <span className="ml-2 w-2 h-2 bg-primary-600 rounded-full flex-shrink-0 mt-2" />
                    )}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                    <span className="capitalize">{alert.type}</span>
                    <span>•</span>
                    <span className="capitalize">{alert.severity}</span>
                    <span>•</span>
                    <span>{formatRelativeTime(alert.timestamp)}</span>
                    {alert.transactionId && (
                      <>
                        <span>•</span>
                        <span className="font-mono">{alert.transactionId}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}

export default AlertsPage
