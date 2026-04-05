import { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar'
import { supabase } from '../../supabaseClient'
import toast from 'react-hot-toast'

function ManageCourses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [showPopup, setShowPopup] = useState(false)
  const [editingCourse, setEditingCourse] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    duration: '',
    status: 'open',
  })

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      toast.error('Failed to load courses!')
    } else {
      setCourses(data)
    }
    setLoading(false)
  }

  const handleAddClick = () => {
    setEditingCourse(null)
    setFormData({ name: '', description: '', duration: '', status: 'open' })
    setShowPopup(true)
  }

  const handleEditClick = (course) => {
    setEditingCourse(course)
    setFormData({
      name: course.name,
      description: course.description,
      duration: course.duration,
      status: course.status,
    })
    setShowPopup(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (editingCourse) {
      // Update course
      const { error } = await supabase
        .from('courses')
        .update({
          name: formData.name,
          status: formData.status,
        })
        .eq('id', editingCourse.id)

      if (error) {
        toast.error('Failed to update course!')
        return
      }
      toast.success('Course updated successfully!')
    } else {
      // Add new course
      const { error } = await supabase
        .from('courses')
        .insert([formData])

      if (error) {
        toast.error('Failed to add course!')
        return
      }
      toast.success('Course added successfully!')
    }

    setShowPopup(false)
    fetchCourses()
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto py-10 px-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Manage Courses
          </h1>
          <button
            onClick={handleAddClick}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition font-medium"
          >
            + Add Course
          </button>
        </div>

        {/* Courses Table */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          {loading ? (
            <div className="text-center py-10 text-gray-400">
              Loading courses...
            </div>
          ) : courses.length === 0 ? (
            <div className="text-center py-10 text-gray-400">
              No courses added yet!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-600">
                    <th className="text-left px-4 py-3 rounded-l-lg">#</th>
                    <th className="text-left px-4 py-3">Course Name</th>
                    <th className="text-left px-4 py-3">Duration</th>
                    <th className="text-left px-4 py-3">Status</th>
                    <th className="text-left px-4 py-3 rounded-r-lg">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((course, index) => (
                    <tr
                      key={course.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="px-4 py-3 text-gray-500">{index + 1}</td>
                      <td className="px-4 py-3 font-medium text-gray-800">
                        {course.name}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {course.duration}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`text-xs px-3 py-1 rounded-full font-medium ${
                            course.status === 'open'
                              ? 'bg-green-100 text-green-600'
                              : 'bg-red-100 text-red-500'
                          }`}
                        >
                          {course.status === 'open' ? 'Open' : 'Closed'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleEditClick(course)}
                          className="bg-blue-50 text-blue-600 px-4 py-1 rounded-lg hover:bg-blue-100 transition text-sm"
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-8">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                {editingCourse ? 'Edit Course' : 'Add New Course'}
              </h2>
              <button
                onClick={() => setShowPopup(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Course Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter course name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>

              {/* Only show these fields when adding */}
              {!editingCourse && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Enter course description"
                      rows={3}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Duration
                    </label>
                    <input
                      type="text"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      placeholder="e.g. 3 months"
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="open">Open</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPopup(false)}
                  className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
                >
                  {editingCourse ? 'Update Course' : 'Add Course'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default ManageCourses