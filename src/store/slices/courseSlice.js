import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  courses: [],
  loading: false,
  error: null,
}

const courseSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    setCourses: (state, action) => {
      state.courses = action.payload
    },
    addCourse: (state, action) => {
      state.courses.push(action.payload)
    },
    updateCourse: (state, action) => {
      const index = state.courses.findIndex(c => c.id === action.payload.id)
      if (index !== -1) {
        state.courses[index] = action.payload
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

export const { setCourses, addCourse, updateCourse, setLoading, setError } = courseSlice.actions
export default courseSlice.reducer