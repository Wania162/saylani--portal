import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { clearUser } from '../store/slices/authSlice'
import toast from 'react-hot-toast'

function Navbar() {
  const { user, role } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(clearUser())
    toast.success('Logout successful!')
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-blue-600">
        SMIT Connect
      </Link>

      {/* Links */}
      <div className="flex items-center gap-6">
        <Link
  to={role === 'student' ? '/student' : role === 'admin' ? '/admin' : '/'}
  className="text-gray-600 hover:text-blue-600"
>
  Home
</Link>

        {/* Admin Links */}
        {role === 'admin' && (
          <>
            {/* <Link to="/admin" className="text-gray-600 hover:text-blue-600">
              Dashboard
            </Link> */}
            <Link to="/admin/students" className="text-gray-600 hover:text-blue-600">
              Students
            </Link>
            <Link to="/admin/courses" className="text-gray-600 hover:text-blue-600">
              Courses
            </Link>
            <Link to="/admin/leaves" className="text-gray-600 hover:text-blue-600">
              Leaves
            </Link>
          </>
        )}

        {/* Auth Buttons */}
        {!user ? (
          <div className="flex gap-3">
            <Link
              to="/login"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50"
            >
              Signup
            </Link>
          </div>
        ) : (
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  )
}

export default Navbar