import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import toast from 'react-hot-toast'

function Signup() {
  const [formData, setFormData] = useState({
    cnic: '',
    roll_number: '',
    password: '',
    confirmPassword: ''
  })

  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Password check
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match!')
      return
    }

    try {
      // Check karo student admin ne add kiya hai ya nahi
      const { data: existingStudent, error: checkError } = await supabase
        .from('students')
        .select('*')
        .eq('cnic', formData.cnic)
        .eq('roll_number', formData.roll_number)
        .single()

      if (checkError || !existingStudent) {
        toast.error('You are not registered! Contact Admin.')
        return
      }

      // Password already set hai?
      if (existingStudent.password) {
        toast.error('Account already exists! Please login.')
        navigate('/login')
        return
      }

      // Password update karo
      const { error: updateError } = await supabase
        .from('students')
        .update({ password: formData.password })
        .eq('cnic', formData.cnic)
        .eq('roll_number', formData.roll_number)

      if (updateError) {
        toast.error('Something went wrong!')
        return
      }

      toast.success('Account created successfully!')
      navigate('/login')

    } catch (err) {
      toast.error('Something went wrong!')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-blue-600 text-center mb-2">
          SMIT Connect
        </h1>
        <p className="text-gray-500 text-center mb-6">Create your account</p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              CNIC
            </label>
            <input
              type="text"
              name="cnic"
              value={formData.cnic}
              onChange={handleChange}
              placeholder="Enter your CNIC"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Roll Number
            </label>
            <input
              type="text"
              name="roll_number"
              value={formData.roll_number}
              onChange={handleChange}
              placeholder="Enter your roll number"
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

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-medium transition"
          >
            Create Account
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-gray-500 text-sm mt-4">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Signup