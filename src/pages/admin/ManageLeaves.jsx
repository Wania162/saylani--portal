import { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar'
import { supabase } from '../../supabaseClient'
import toast from 'react-hot-toast'

function ManageLeaves() {
  const [leaves, setLeaves] = useState([])
  const [loading, setLoading] = useState(true)
  const [showPopup, setShowPopup] = useState(false)
  const [selectedLeave, setSelectedLeave] = useState(null)

  useEffect(() => {
    fetchLeaves()
  }, [])

  const fetchLeaves = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('leaves')
      .select('*, students(name, roll_number)')
      .order('created_at', { ascending: false })

    if (error) {
      toast.error('Failed to load leaves!')
    } else {
      setLeaves(data)
    }
    setLoading(false)
  }

  const handleViewClick = (leave) => {
    setSelectedLeave(leave)
    setShowPopup(true)
  }

  const handleStatusUpdate = async (id, status) => {
    const { error } = await supabase
      .from('leaves')
      .update({ status })
      .eq('id', id)

    if (error) {
      toast.error('Failed to update status!')
      return
    }

    toast.success(`Leave ${status} successfully!`)
    setShowPopup(false)
    fetchLeaves()
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-600'
      case 'rejected':
        return 'bg-red-100 text-red-500'
      default:
        return 'bg-yellow-100 text-yellow-600'
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto py-10 px-6">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Manage Leaves
          </h1>
          <p className="text-gray-500 mt-1">
            View and manage all student leave requests
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-yellow-50 p-4 rounded-xl text-center">
            <p className="text-yellow-600 font-bold text-2xl">
              {leaves.filter(l => l.status === 'pending').length}
            </p>
            <p className="text-yellow-500 text-sm mt-1">Pending</p>
          </div>
          <div className="bg-green-50 p-4 rounded-xl text-center">
            <p className="text-green-600 font-bold text-2xl">
              {leaves.filter(l => l.status === 'approved').length}
            </p>
            <p className="text-green-500 text-sm mt-1">Approved</p>
          </div>
          <div className="bg-red-50 p-4 rounded-xl text-center">
            <p className="text-red-600 font-bold text-2xl">
              {leaves.filter(l => l.status === 'rejected').length}
            </p>
            <p className="text-red-500 text-sm mt-1">Rejected</p>
          </div>
        </div>

        {/* Leaves Table */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          {loading ? (
            <div className="text-center py-10 text-gray-400">
              Loading leaves...
            </div>
          ) : leaves.length === 0 ? (
            <div className="text-center py-10 text-gray-400">
              No leave requests yet!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-600">
                    <th className="text-left px-4 py-3 rounded-l-lg">#</th>
                    <th className="text-left px-4 py-3">Student</th>
                    <th className="text-left px-4 py-3">Roll No</th>
                    <th className="text-left px-4 py-3">From</th>
                    <th className="text-left px-4 py-3">To</th>
                    <th className="text-left px-4 py-3">Status</th>
                    <th className="text-left px-4 py-3 rounded-r-lg">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {leaves.map((leave, index) => (
                    <tr
                      key={leave.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="px-4 py-3 text-gray-500">{index + 1}</td>
                      <td className="px-4 py-3 font-medium text-gray-800">
                        {leave.students?.name || 'N/A'}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {leave.students?.roll_number || 'N/A'}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {leave.from_date}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {leave.to_date}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusStyle(leave.status)}`}>
                          {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleViewClick(leave)}
                          className="bg-blue-50 text-blue-600 px-4 py-1 rounded-lg hover:bg-blue-100 transition text-sm"
                        >
                          View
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

      {/* Leave Detail Popup */}
      {showPopup && selectedLeave && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-8">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                Leave Details
              </h2>
              <button
                onClick={() => setShowPopup(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ✕
              </button>
            </div>

            {/* Details */}
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-500 text-sm">Student Name</span>
                <span className="font-medium text-gray-800">
                  {selectedLeave.students?.name || 'N/A'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 text-sm">Roll Number</span>
                <span className="font-medium text-gray-800">
                  {selectedLeave.students?.roll_number || 'N/A'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 text-sm">From Date</span>
                <span className="font-medium text-gray-800">
                  {selectedLeave.from_date}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 text-sm">To Date</span>
                <span className="font-medium text-gray-800">
                  {selectedLeave.to_date}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 text-sm">Status</span>
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusStyle(selectedLeave.status)}`}>
                  {selectedLeave.status.charAt(0).toUpperCase() + selectedLeave.status.slice(1)}
                </span>
              </div>
              <div>
                <span className="text-gray-500 text-sm">Reason</span>
                <p className="mt-1 text-gray-800 bg-gray-50 p-3 rounded-lg text-sm">
                  {selectedLeave.reason}
                </p>
              </div>

              {/* Image */}
              {selectedLeave.image_url && (
                <div>
                  <span className="text-gray-500 text-sm">Attached Image</span>
                  <img
                    src={selectedLeave.image_url}
                    alt="Leave attachment"
                    className="mt-2 w-full rounded-lg object-cover max-h-48"
                  />
                </div>
              )}
            </div>

            {/* Action Buttons — only show if pending */}
            {selectedLeave.status === 'pending' && (
              <div className="flex gap-3">
                <button
                  onClick={() => handleStatusUpdate(selectedLeave.id, 'rejected')}
                  className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
                >
                  Reject
                </button>
                <button
                  onClick={() => handleStatusUpdate(selectedLeave.id, 'approved')}
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
                >
                  Approve
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  )
}

export default ManageLeaves