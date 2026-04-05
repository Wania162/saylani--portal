import { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar'
import { supabase } from '../../supabaseClient'
import toast from 'react-hot-toast'

function ManageAdmissions() {
  const [admissions, setAdmissions] = useState([])
  const [loading, setLoading] = useState(true)
  const [showPopup, setShowPopup] = useState(false)
  const [selectedAdmission, setSelectedAdmission] = useState(null)

  useEffect(() => {
    fetchAdmissions()
  }, [])

  const fetchAdmissions = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('admissions')
      .select('*, courses(name)')
      .order('created_at', { ascending: false })

    if (error) {
      toast.error('Failed to load admissions!')
    } else {
      setAdmissions(data)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto py-10 px-6">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Manage Admissions</h1>
          <p className="text-gray-500 mt-1">View all student admission applications</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          {loading ? (
            <div className="text-center py-10 text-gray-400">Loading admissions...</div>
          ) : admissions.length === 0 ? (
            <div className="text-center py-10 text-gray-400">No admissions yet!</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-600">
                    <th className="text-left px-4 py-3 rounded-l-lg">#</th>
                    <th className="text-left px-4 py-3">Name</th>
                    <th className="text-left px-4 py-3">CNIC</th>
                    <th className="text-left px-4 py-3">Phone</th>
                    <th className="text-left px-4 py-3">Course</th>
                    <th className="text-left px-4 py-3 rounded-r-lg">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {admissions.map((admission, index) => (
                    <tr key={admission.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-500">{index + 1}</td>
                      <td className="px-4 py-3 font-medium text-gray-800">{admission.name}</td>
                      <td className="px-4 py-3 text-gray-600">{admission.cnic}</td>
                      <td className="px-4 py-3 text-gray-600">{admission.phone}</td>
                      <td className="px-4 py-3 text-gray-600">{admission.courses?.name}</td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => { setSelectedAdmission(admission); setShowPopup(true) }}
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

      {/* Detail Popup */}
      {showPopup && selectedAdmission && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Admission Details</h2>
              <button onClick={() => setShowPopup(false)} className="text-gray-400 hover:text-gray-600 text-2xl">✕</button>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-500 text-sm">Full Name</span>
                <span className="font-medium text-gray-800">{selectedAdmission.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 text-sm">Father Name</span>
                <span className="font-medium text-gray-800">{selectedAdmission.father_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 text-sm">CNIC</span>
                <span className="font-medium text-gray-800">{selectedAdmission.cnic}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 text-sm">Phone</span>
                <span className="font-medium text-gray-800">{selectedAdmission.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 text-sm">Email</span>
                <span className="font-medium text-gray-800">{selectedAdmission.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 text-sm">Course</span>
                <span className="font-medium text-gray-800">{selectedAdmission.courses?.name}</span>
              </div>
              <div>
                <span className="text-gray-500 text-sm">Address</span>
                <p className="mt-1 text-gray-800 bg-gray-50 p-3 rounded-lg text-sm">{selectedAdmission.address}</p>
              </div>
            </div>
            <button
              onClick={() => setShowPopup(false)}
              className="w-full mt-6 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ManageAdmissions