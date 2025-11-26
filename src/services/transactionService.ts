import api from './api'
import { Transaction } from '@/types'

export const transactionService = {
  getAll: async (): Promise<Transaction[]> => {
    const response = await api.get<Transaction[]>('/transactions')
    return response.data
  },

  getById: async (id: string): Promise<Transaction> => {
    const response = await api.get<Transaction>(`/transactions/${id}`)
    return response.data
  },

  flagAsFraud: async (id: string): Promise<Transaction> => {
    const response = await api.post<Transaction>(`/transactions/${id}/flag`)
    return response.data
  },

  updateStatus: async (id: string, status: Transaction['status']): Promise<Transaction> => {
    const response = await api.patch<Transaction>(`/transactions/${id}`, { status })
    return response.data
  },
}
