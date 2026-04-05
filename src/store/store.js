import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import courseReducer from './slices/courseSlice'
import leaveReducer from './slices/leaveSlice'

const store = configureStore({
  reducer: {
    auth: authReducer,
    courses: courseReducer,
    leaves: leaveReducer,
  },
})

export default store