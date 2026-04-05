import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Navbar from '../../components/Navbar'
import { supabase } from '../../supabaseClient'

function AdminDashboard() {
  const { user } = useSelector((state) => state.auth)
  const navigate = useNavigate()

  const [stats, setStats] = useState({
    totalStudents: 0,
    totalCourses: 0,
    pendingLeaves: 0,
    totalAdmissions: 0,
  })

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    // Students count
    const { count: studentsCount } = await supabase
      .from('students')
      .select('*', { count: 'exact', head: true })

    // Courses count
    const { count: coursesCount } = await supabase
      .from('courses')
      .select('*', { count: 'exact', head: true })

    // Pending leaves count
    const { count: leavesCount } = await supabase
      .from('leaves')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'pending')

    // Admissions count
    const { count: admissionsCount } = await supabase
      .from('admissions')
      .select('*', { count: 'exact', head: true })

    setStats({
      totalStudents: studentsCount || 0,
      totalCourses: coursesCount || 0,
      pendingLeaves: leavesCount || 0,
      totalAdmissions: admissionsCount || 0,
    })
  }

  const cards = [
    {
      title: 'Total Students',
      value: stats.totalStudents,
      bg: 'bg-blue-50',
      iconBg: 'bg-blue-100',
      textColor: 'text-blue-600',
      icon: '👨‍🎓',
      path: '/admin/students',
    },
    {
      title: 'Total Courses',
      value: stats.totalCourses,
      bg: 'bg-green-50',
      iconBg: 'bg-green-100',
      textColor: 'text-green-600',
      icon: '📚',
      path: '/admin/courses',
    },
    {
      title: 'Pending Leaves',
      value: stats.pendingLeaves,
      bg: 'bg-yellow-50',
      iconBg: 'bg-yellow-100',
      textColor: 'text-yellow-600',
      icon: '📝',
      path: '/admin/leaves',
    },
    {
      title: 'Total Admissions',
      value: stats.totalAdmissions,
      bg: 'bg-purple-50',
      iconBg: 'bg-purple-100',
      textColor: 'text-purple-600',
      icon: '🎓',
      path: '/admin/admissions',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto py-10 px-6">

        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome, {user?.name} 👋
          </h1>
          <p className="text-gray-500 mt-1">
            Here is your admin dashboard overview
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {cards.map((card, index) => (
            <div
              key={index}
              onClick={() => navigate(card.path)}
              className={`${card.bg} p-6 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition`}
            >
              <div className={`${card.iconBg} w-12 h-12 rounded-full flex items-center justify-center mb-4`}>
                <span className="text-2xl">{card.icon}</span>
              </div>
              <h3 className="text-gray-500 text-sm mb-1">{card.title}</h3>
              <p className={`text-3xl font-bold ${card.textColor}`}>
                {card.value}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => navigate('/admin/students')}
              className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Manage Students
            </button>
            <button
              onClick={() => navigate('/admin/courses')}
              className="bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-medium"
            >
              Manage Courses
            </button>
            <button
              onClick={() => navigate('/admin/leaves')}
              className="bg-yellow-500 text-white py-3 rounded-lg hover:bg-yellow-600 transition font-medium"
            >
              Manage Leaves
            </button>
            <button
              onClick={() => navigate('/admin/students')}
              className="bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition font-medium"
            >
              Add New Admin
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default AdminDashboard