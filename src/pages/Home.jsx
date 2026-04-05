import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Welcome to SMIT Connect Portal
        </h1>
        <p className="text-xl mb-4 text-blue-100">
          Saylani Mass I.T. Training — Empowering Youth Through Technology
        </p>
        <p className="text-md mb-10 text-blue-200 max-w-2xl mx-auto">
          Register for free IT courses, manage your admissions, submit leave requests and stay updated with latest SMIT news
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <button
            onClick={() => navigate('/login')}
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition text-lg"
          >
            Student Login
          </button>
          <button
            onClick={() => navigate('/signup')}
            className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition text-lg"
          >
            Student Signup
          </button>
          <button
            onClick={() => navigate('/courses')}
            className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition text-lg"
          >
            New Courses
          </button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-10 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-3xl font-bold text-blue-600">100K+</p>
            <p className="text-gray-500 text-sm mt-1">Students Enrolled</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-green-600">50+</p>
            <p className="text-gray-500 text-sm mt-1">Courses Available</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-purple-600">20+</p>
            <p className="text-gray-500 text-sm mt-1">Campuses</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-orange-500">Free</p>
            <p className="text-gray-500 text-sm mt-1">Education for All</p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          What You Can Do
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            onClick={() => navigate('/login')}
            className="bg-white p-8 rounded-xl shadow-sm text-center cursor-pointer hover:shadow-md transition"
          >
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📚</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Explore Courses</h3>
            <p className="text-gray-500 text-sm">
              Browse all available free IT courses and apply for admissions easily
            </p>
          </div>

          <div
            onClick={() => navigate('/login')}
            className="bg-white p-8 rounded-xl shadow-sm text-center cursor-pointer hover:shadow-md transition"
          >
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🎓</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Apply for Admission</h3>
            <p className="text-gray-500 text-sm">
              Fill out the admission form and track your application status online
            </p>
          </div>

          <div
            onClick={() => navigate('/login')}
            className="bg-white p-8 rounded-xl shadow-sm text-center cursor-pointer hover:shadow-md transition"
          >
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🗓️</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Leave Management</h3>
            <p className="text-gray-500 text-sm">
              Submit leave requests and check approval status anytime from anywhere
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-blue-700 text-white mt-16 py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

          <div>
            <h3 className="text-xl font-bold mb-4">SMIT Connect</h3>
            <p className="text-blue-200 text-sm">
              Saylani Mass I.T. Training portal for managing courses, admissions and leave requests.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-blue-200 text-sm">
              <li
                className="cursor-pointer hover:text-white"
                onClick={() => navigate('/')}
              >Home</li>
              <li
                className="cursor-pointer hover:text-white"
                onClick={() => navigate('/courses')}
              >Courses</li>
              <li
                className="cursor-pointer hover:text-white"
                onClick={() => navigate('/login')}
              >Student Login</li>
              <li
                className="cursor-pointer hover:text-white"
                onClick={() => navigate('/signup')}
              >Student Signup</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-blue-200 text-sm">
              <li>📍 Karachi, Pakistan</li>
              <li>🌐 www.saylanimit.com</li>
              <li>📘 facebook.com/saylani.smit</li>
            </ul>
          </div>

        </div>
        <div className="text-center text-blue-300 text-sm mt-10 border-t border-blue-600 pt-6">
          © 2024 SMIT Connect Portal. All rights reserved.
        </div>
      </footer>

    </div>
  )
}

export default Home