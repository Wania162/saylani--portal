import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { supabase } from '../supabaseClient'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'

function StudentLeaves() {
  const { user } = useSelector((state) => state.auth)
  const [leaves, setLeaves] = useState([])
  const [loading, setLoading] = useState(true)
  const [showPopup, setShowPopup] = useState(false)
  const [imageFile, setImageFile] = useState(null)
  const [formData, setFormData] = useState({
    reason: '',
    from_date: '',
    to_date: '',
  })

  useEffect(() => {
    fetchLeaves()
  }, [])

  const fetchLeaves = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('leaves')
      .select('*')
      .eq('student_id', user?.id)
      .order('created_at', { ascending: false })

    if (error) {
      toast.error('Failed to load leaves!')
    } else {
      setLeaves(data)
    }
    setLoading(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    let image_url = null

    // Image upload
    if (imageFile) {
      const fileName = `${user?.id}_${Date.now()}`
      const { data: uploadData, error: uploadError } = await supabase
        .storage
        .from('leave-images')
        .upload(fileName, imageFile)

      if (uploadError) {
        toast.error('Image upload failed!')
        return
      }

      const { data: urlData } = supabase
        .storage
        .from('leave-images')
        .getPublicUrl(fileName)

      image_url = urlData.publicUrl
    }

    // Leave submit
    const { error } = await supabase
      .from('leaves')
      .insert([{
        student_id: user?.id,
        reason: formData.reason,
        from_date: formData.from_date,
        to_date: formData.to_date,
        image_url,
        status: 'pending',
      }])

    if (error) {
      toast.error('Failed to submit leave!')
      return
    }

    toast.success('Leave submitted successfully!')
    setShowPopup(false)
    setFormData({ reason: '', from_date: '', to_date: '' })
    setImageFile(null)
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

      <div className="max-w-4xl mx-auto py-10 px-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">My Leaves</h1>
            <p className="text-gray-500 mt-1">Submit and track your leave requests</p>
          </div>
          <button
            onClick={() => setShowPopup(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            + New Leave
          </button>
        </div>

        {/* Leaves List */}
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
            <div className="space-y-4">
              {leaves.map((leave, index) => (
                <div
                  key={leave.id}
                  className="border border-gray-100 rounded-xl p-4 hover:bg-gray-50 transition"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-800 mb-1">
                        {leave.reason}
                      </p>
                      <p className="text-sm text-gray-500">
                        {leave.from_date} → {leave.to_date}
                      </p>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusStyle(leave.status)}`}>
                      {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                    </span>
                  </div>
                  {leave.image_url && (
                    <img
                      src={leave.image_url}
                      alt="attachment"
                      className="mt-3 w-full max-h-40 object-cover rounded-lg"
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Submit Leave Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-8">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                Submit Leave Request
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
                  Reason
                </label>
                <textarea
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  placeholder="Enter leave reason"
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    From Date
                  </label>
                  <input
                    type="date"
                    value={formData.from_date}
                    onChange={(e) => setFormData({ ...formData, from_date: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    To Date
                  </label>
                  <input
                    type="date"
                    value={formData.to_date}
                    onChange={(e) => setFormData({ ...formData, to_date: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Attach Image (Optional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files[0])}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none text-sm text-gray-500"
                />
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
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                >
                  Submit Leave
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default StudentLeaves