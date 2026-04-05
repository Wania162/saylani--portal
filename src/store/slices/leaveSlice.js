import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  leaves: [],
  loading: false,
  error: null,
}

const leaveSlice = createSlice({
  name: 'leaves',
  initialState,
  reducers: {
    setLeaves: (state, action) => {
      state.leaves = action.payload
    },
    addLeave: (state, action) => {
      state.leaves.push(action.payload)
    },
    updateLeave: (state, action) => {
      const index = state.leaves.findIndex(l => l.id === action.payload.id)
      if (index !== -1) {
        state.leaves[index] = action.payload
      }
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
  },
})

export const { setLeaves, addLeave, updateLeave, setLoading, setError } = leaveSlice.actions
export default leaveSlice.reducer