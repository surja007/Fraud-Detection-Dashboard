import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { Transaction } from '@/types'

export const exportToPDF = (transactions: Transaction[], title: string = 'Fraud Detection Report') => {
  const doc = new jsPDF()

  // Add title
  doc.setFontSize(18)
  doc.text(title, 14, 20)

  // Add date
  doc.setFontSize(11)
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 30)

  // Add summary
  const fraudCount = transactions.filter(t => t.isFraud).length
  const totalAmount = transactions.reduce((sum, t) => sum + t.amount, 0)
  const fraudAmount = transactions.filter(t => t.isFraud).reduce((sum, t) => sum + t.amount, 0)

  doc.setFontSize(10)
  doc.text(`Total Transactions: ${transactions.length}`, 14, 40)
  doc.text(`Fraud Detected: ${fraudCount} (${((fraudCount / transactions.length) * 100).toFixed(1)}%)`, 14, 46)
  doc.text(`Total Amount: $${totalAmount.toFixed(2)}`, 14, 52)
  doc.text(`Fraud Amount: $${fraudAmount.toFixed(2)}`, 14, 58)

  // Add table
  autoTable(doc, {
    startY: 65,
    head: [['ID', 'Date', 'Amount', 'Merchant', 'Status', 'Fraud Score']],
    body: transactions.map(t => [
      t.id,
      new Date(t.timestamp).toLocaleDateString(),
      `$${t.amount.toFixed(2)}`,
      t.merchantName,
      t.status,
      `${(t.fraudScore * 100).toFixed(1)}%`,
    ]),
    styles: { fontSize: 8 },
    headStyles: { fillColor: [6, 95, 70] },
  })

  doc.save(`fraud-report-${Date.now()}.pdf`)
}

export const exportToCSV = (transactions: Transaction[], filename: string = 'transactions') => {
  const headers = [
    'ID',
    'User ID',
    'Amount',
    'Currency',
    'Timestamp',
    'Location',
    'Device',
    'IP Address',
    'Merchant',
    'Category',
    'Status',
    'Fraud Score',
    'Is Fraud',
  ]

  const rows = transactions.map(t => [
    t.id,
    t.userId,
    t.amount,
    t.currency,
    t.timestamp,
    t.location,
    t.device,
    t.ipAddress,
    t.merchantName,
    t.category,
    t.status,
    t.fraudScore,
    t.isFraud,
  ])

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
  ].join('\n')

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  link.setAttribute('href', url)
  link.setAttribute('download', `${filename}-${Date.now()}.csv`)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
