import api from './api'
import { PredictionRequest, PredictionResponse } from '@/types'

export const mlService = {
  predict: async (data: PredictionRequest): Promise<PredictionResponse> => {
    const response = await api.post<PredictionResponse>('/predict', data)
    return response.data
  },

  batchPredict: async (transactions: PredictionRequest[]): Promise<PredictionResponse[]> => {
    const response = await api.post<PredictionResponse[]>('/predict/batch', { transactions })
    return response.data
  },

  getModelMetrics: async () => {
    const response = await api.get('/model/metrics')
    return response.data
  },
}
