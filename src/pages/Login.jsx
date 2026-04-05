import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { setUser, setLoading, setError } from '../store/slices/authSlice'
import { supabase } from '../supabaseClient'
import toast from 'react-hot-toast'

function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: 'student'
  })

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    dispatch(setLoading(true))

    try {
      if (formData.role === 'admin') {
        // Admin login
        const { data, error } = await supabase
          .from('admins')
          .select('*')
          .eq('username', formData.username)
          .eq('password', formData.password)
          .single()

        if (error || !data) {
          toast.error('Invalid username or password!')
          dispatch(setLoading(false))
          return
        }

        dispatch(setUser({ user: data, role: 'admin' }))
        toast.success('Admin login successful!')
        navigate('/admin')

      } else {
        // Student login
        const { data, error } = await supabase
          .from('students')
          .select('*')
          .eq('roll_number', formData.username)
          .eq('password', formData.password)
          .single()

        if (error || !data) {
          toast.error('Invalid roll number or password!')
          dispatch(setLoading(false))
          return
        }

        dispatch(setUser({ user: data, role: 'student' }))
        toast.success('Login successful!')
        navigate('/student')
      }

    } catch (err) {
      toast.error('Something went wrong!')
    }

    dispatch(setLoading(false))
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-blue-600 text-center mb-2">
          SMIT Connect
        </h1>
        <p className="text-gray-500 text-center mb-6">Login to your account</p>

        {/* Role Switch */}
        <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setFormData({ ...formData, role: 'student' })}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
              formData.role === 'student'
                ? 'bg-blue-600 text-white'
                : 'text-gray-500'
            }`}
          >
            Student
          </button>
          <button
            onClick={() => setFormData({ ...formData, role: 'admin' })}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
              formData.role === 'admin'
                ? 'bg-blue-600 text-white'
                : 'text-gray-500'
            }`}
          >
            Admin
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {formData.role === 'admin' ? 'Username' : 'Roll Number'}
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder={formData.role === 'admin' ? 'Enter username' : 'Enter roll number'}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-medium transition"
          >
            Login
          </button>
        </form>

        {/* Signup Link */}
        <p className="text-center text-gray-500 text-sm mt-4">
          Don't have an account?{' '}
          <Link to="/signup" className="text-blue-600 hover:underline">
            Signup
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Login