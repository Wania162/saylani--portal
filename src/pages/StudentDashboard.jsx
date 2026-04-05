import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

function StudentDashboard() {
  const { user } = useSelector((state) => state.auth)
  const navigate = useNavigate()

  const cards = [
    {
      title: 'Explore Courses',
      description: 'Browse all available courses and apply for admissions',
      icon: '📚',
      bg: 'bg-blue-50',
      iconBg: 'bg-blue-100',
      textColor: 'text-blue-600',
      path: '/student/courses',
    },
    {
      title: 'My Leaves',
      description: 'Submit leave requests and track their status',
      icon: '🗓️',
      bg: 'bg-green-50',
      iconBg: 'bg-green-100',
      textColor: 'text-green-600',
      path: '/student/leaves',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-4xl mx-auto py-10 px-6">

        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome, {user?.name} 👋
          </h1>
          <p className="text-gray-500 mt-1">
            What would you like to do today?
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              onClick={() => navigate(card.path)}
              className={`${card.bg} p-8 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition`}
            >
              <div className={`${card.iconBg} w-14 h-14 rounded-full flex items-center justify-center mb-4`}>
                <span className="text-3xl">{card.icon}</span>
              </div>
              <h2 className={`text-xl font-bold ${card.textColor} mb-2`}>
                {card.title}
              </h2>
              <p className="text-gray-500 text-sm">
                {card.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default StudentDashboard