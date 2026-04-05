import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

// Pages
import Home from './pages/Home'
import Courses from './pages/Courses'
import Login from './pages/Login'
import Signup from './pages/Signup'
import StudentDashboard from './pages/StudentDashboard'
import StudentLeaves from './pages/StudentLeaves'


// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard'
import ManageStudents from './pages/admin/ManageStudents'
import ManageCourses from './pages/admin/ManageCourses'
import ManageAdmissions from './pages/admin/ManageAdmissions'
import ManageLeaves from './pages/admin/ManageLeaves'

// Protected Route
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  const { user, role } = useSelector((state) => state.auth)

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Student Protected Routes */}
        <Route element={<ProtectedRoute allowedRole="student" />}>
          <Route path="/student/courses" element={<Courses />} />
        <Route path="/student/leaves" element={<StudentLeaves />} />
        <Route path="/student" element={<StudentDashboard />} />
        </Route>

        {/* Admin Protected Routes */}
        <Route element={<ProtectedRoute allowedRole="admin" />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/students" element={<ManageStudents />} />
          <Route path="/admin/courses" element={<ManageCourses />} />
          <Route path="/admin/leaves" element={<ManageLeaves />} />
          <Route path="/admin/admissions" element={<ManageAdmissions />} />
        </Route>

        {/* Unknown route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App