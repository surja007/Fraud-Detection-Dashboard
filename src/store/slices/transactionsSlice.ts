import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Transaction } from '@/types'

interface TransactionsState {
  transactions: Transaction[]
  loading: boolean
  error: string | null
  filters: {
    search: string
    status: string
    dateFrom: string
    dateTo: string
  }
  pagination: {
    page: number
    pageSize: number
    total: number
  }
}

const initialState: TransactionsState = {
  transactions: [],
  loading: false,
  error: null,
  filters: {
    search: '',
    status: 'all',
    dateFrom: '',
    dateTo: '',
  },
  pagination: {
    page: 1,
    pageSize: 10,
    total: 0,
  },
}

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    setTransactions: (state, action: PayloadAction<Transaction[]>) => {
      state.transactions = action.payload
      state.pagination.total = action.payload.length
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
    updateTransaction: (state, action: PayloadAction<Transaction>) => {
      const index = state.transactions.findIndex(t => t.id === action.payload.id)
      if (index !== -1) {
        state.transactions[index] = action.payload
      }
    },
    setFilters: (state, action: PayloadAction<Partial<TransactionsState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    setPagination: (state, action: PayloadAction<Partial<TransactionsState['pagination']>>) => {
      state.pagination = { ...state.pagination, ...action.payload }
    },
  },
})

export const { 
  setTransactions, 
  setLoading, 
  setError, 
  updateTransaction,
  setFilters,
  setPagination,
} = transactionsSlice.actions

export default transactionsSlice.reducer
