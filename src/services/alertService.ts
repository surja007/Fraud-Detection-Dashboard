import api from './api'
import { Alert } from '@/types'

export const alertService = {
  getAll: async (): Promise<Alert[]> => {
    const response = await api.get<Alert[]>('/alerts')
    return response.data
  },

  markAsRead: async (id: string): Promise<void> => {
    await api.patch(`/alerts/${id}/read`)
  },

  markAllAsRead: async (): Promise<void> => {
    await api.patch('/alerts/read-all')
  },
}
