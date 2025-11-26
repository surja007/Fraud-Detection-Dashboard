import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Alert } from '@/types'

interface AlertsState {
  alerts: Alert[]
  unreadCount: number
}

const initialState: AlertsState = {
  alerts: [],
  unreadCount: 0,
}

const alertsSlice = createSlice({
  name: 'alerts',
  initialState,
  reducers: {
    addAlert: (state, action: PayloadAction<Alert>) => {
      state.alerts.unshift(action.payload)
      if (!action.payload.read) {
        state.unreadCount += 1
      }
    },
    setAlerts: (state, action: PayloadAction<Alert[]>) => {
      state.alerts = action.payload
      state.unreadCount = action.payload.filter(a => !a.read).length
    },
    markAsRead: (state, action: PayloadAction<string>) => {
      const alert = state.alerts.find(a => a.id === action.payload)
      if (alert && !alert.read) {
        alert.read = true
        state.unreadCount -= 1
      }
    },
    markAllAsRead: (state) => {
      state.alerts.forEach(alert => {
        alert.read = true
      })
      state.unreadCount = 0
    },
  },
})

export const { addAlert, setAlerts, markAsRead, markAllAsRead } = alertsSlice.actions
export default alertsSlice.reducer
