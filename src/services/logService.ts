import api from './api'
import { ActivityLog } from '@/types'

export const logService = {
  getAll: async (): Promise<ActivityLog[]> => {
    const response = await api.get<ActivityLog[]>('/logs')
    return response.data
  },

  create: async (log: Omit<ActivityLog, 'id' | 'timestamp'>): Promise<ActivityLog> => {
    const response = await api.post<ActivityLog>('/logs', log)
    return response.data
  },
}
