export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount)
}

export const formatDate = (date: string | Date): string => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export const formatDateTime = (date: string | Date): string => {
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export const formatRelativeTime = (date: string | Date): string => {
  const now = new Date()
  const then = new Date(date)
  const diffMs = now.getTime() - then.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return formatDate(date)
}

export const getFraudScoreColor = (score: number): string => {
  if (score < 0.3) return 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400'
  if (score < 0.7) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400'
  return 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400'
}

export const getFraudScoreLabel = (score: number): string => {
  if (score < 0.3) return 'Safe'
  if (score < 0.7) return 'Suspicious'
  return 'Fraud'
}

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'completed':
      return 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400'
    case 'pending':
      return 'text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400'
    case 'flagged':
      return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400'
    case 'blocked':
      return 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400'
    default:
      return 'text-gray-600 bg-gray-100 dark:bg-gray-900/30 dark:text-gray-400'
  }
}

export const getSeverityColor = (severity: string): string => {
  switch (severity) {
    case 'low':
      return 'text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400'
    case 'medium':
      return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400'
    case 'high':
      return 'text-orange-600 bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400'
    case 'critical':
      return 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400'
    default:
      return 'text-gray-600 bg-gray-100 dark:bg-gray-900/30 dark:text-gray-400'
  }
}
