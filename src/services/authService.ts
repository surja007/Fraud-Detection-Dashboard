import api from './api'

export interface LoginCredentials {
  email: string
  password: string
  role?: 'admin' | 'analyst'
}

export interface LoginResponse {
  token: string
  user: {
    id: string
    email: string
    name: string
    role: 'admin' | 'analyst'
  }
}

export const authService = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/login', credentials)
    return response.data
  },

  logout: async (): Promise<void> => {
    await api.post('/logout')
  },

  changePassword: async (oldPassword: string, newPassword: string): Promise<void> => {
    await api.post('/change-password', { oldPassword, newPassword })
  },
}
