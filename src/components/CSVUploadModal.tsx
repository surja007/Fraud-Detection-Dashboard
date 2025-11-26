import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { X, Upload, FileText, Loader } from 'lucide-react'
import Papa from 'papaparse'
import { useAppDispatch } from '@/hooks/redux'
import { setTransactions } from '@/store/slices/transactionsSlice'
import { addAlert } from '@/store/slices/alertsSlice'
import { Transaction } from '@/types'
import toast from 'react-hot-toast'

interface CSVUploadModalProps {
  onClose: () => void
}

const CSVUploadModal = ({ onClose }: CSVUploadModalProps) => {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const dispatch = useAppDispatch()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleUpload = async () => {
    if (!file) {
      toast.error('Please select a file')
      return
    }

    setLoading(true)
    setProgress(0)

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          const transactions: Transaction[] = []
          const total = results.data.length

          for (let i = 0; i < results.data.length; i++) {
            const row: any = results.data[i]
            
            // Simulate ML prediction
            const fraudScore = Math.random()
            const isFraud = fraudScore > 0.7

            transactions.push({
              id: row.id || `TXN${Date.now()}${i}`,
              userId: row.userId || row.user_id || `USER${i}`,
              amount: parseFloat(row.amount) || 0,
              currency: row.currency || 'USD',
              timestamp: row.timestamp || new Date().toISOString(),
              location: row.location || 'Unknown',
              device: row.device || 'Unknown',
              ipAddress: row.ipAddress || row.ip_address || '0.0.0.0',
              merchantName: row.merchantName || row.merchant || 'Unknown',
              category: row.category || 'Other',
              status: isFraud ? 'flagged' : 'completed',
              fraudScore,
              isFraud,
              features: {
                amountDeviation: Math.random() * 2,
                locationAnomaly: Math.random(),
                timeAnomaly: Math.random(),
                deviceAnomaly: Math.random(),
              },
            })

            // Update progress
            setProgress(Math.round(((i + 1) / total) * 100))

            // Simulate processing delay
            if (i % 10 === 0) {
              await new Promise(resolve => setTimeout(resolve, 100))
            }
          }

          // Update store
          dispatch(setTransactions(transactions))

          // Add alert for fraud detections
          const fraudCount = transactions.filter(t => t.isFraud).length
          if (fraudCount > 0) {
            dispatch(addAlert({
              id: `ALERT${Date.now()}`,
              type: 'fraud',
              severity: 'high',
              title: 'CSV Import Complete',
              message: `Imported ${transactions.length} transactions. ${fraudCount} potential fraud cases detected.`,
              timestamp: new Date().toISOString(),
              read: false,
            }))
          }

          toast.success(`Successfully imported ${transactions.length} transactions`)
          onClose()
        } catch (error) {
          console.error('Error processing CSV:', error)
          toast.error('Failed to process CSV file')
        } finally {
          setLoading(false)
        }
      },
      error: (error) => {
        console.error('Error parsing CSV:', error)
        toast.error('Failed to parse CSV file')
        setLoading(false)
      },
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="glass-card max-w-md w-full"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold">Import CSV</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
            disabled={loading}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div
            onClick={() => !loading && fileInputRef.current?.click()}
            className={`border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center ${
              loading ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:border-primary-500'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              className="hidden"
              disabled={loading}
            />
            {file ? (
              <div className="flex items-center justify-center space-x-2">
                <FileText className="w-8 h-8 text-primary-600" />
                <div className="text-left">
                  <p className="font-medium">{file.name}</p>
                  <p className="text-sm text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
                </div>
              </div>
            ) : (
              <>
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600 dark:text-gray-400">Click to upload CSV file</p>
                <p className="text-sm text-gray-500 mt-1">or drag and drop</p>
              </>
            )}
          </div>

          {loading && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Processing...</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-300 font-medium mb-2">CSV Format:</p>
            <p className="text-xs text-blue-700 dark:text-blue-400">
              Required columns: id, userId, amount, timestamp, location, device, merchantName
            </p>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 btn-secondary"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              onClick={handleUpload}
              className="flex-1 btn-primary flex items-center justify-center space-x-2"
              disabled={!file || loading}
            >
              {loading ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  <span>Upload</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default CSVUploadModal
