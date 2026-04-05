import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoute({ allowedRole }) {
  const { user, role } = useSelector((state) => state.auth)

  if (!user) {
    return <Navigate to="/login" />
  }

  if (role !== allowedRole) {
    return <Navigate to="/" />
  }

  return <Outlet />
}

export default ProtectedRoute