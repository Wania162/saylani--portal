import { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar'
import { supabase } from '../../supabaseClient'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import * as XLSX from 'xlsx'

function ManageStudents() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddAdmin, setShowAddAdmin] = useState(false)
  const [showResetPassword, setShowResetPassword] = useState(false)
  const [adminForm, setAdminForm] = useState({
    name: '',
    username: '',
    password: '',
  })
  const [resetForm, setResetForm] = useState({
    old_password: '',
    new_password: '',
  })
  const { user } = useSelector((state) => state.auth)

  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      toast.error('Failed to load students!')
    } else {
      setStudents(data)
    }
    setLoading(false)
  }

  // Download Sample Excel
  const downloadSampleExcel = () => {
    const sampleData = [
      { name: 'Ali Ahmed', cnic: '1234567890123', roll_number: 'SMIT-001' },
      { name: 'Sara Khan', cnic: '9876543210987', roll_number: 'SMIT-002' },
      { name: 'Usman Ali', cnic: '1122334455667', roll_number: 'SMIT-003' },
      { name: 'hassan', cnic: '3456732198734', roll_number: 'SMIT-004' },

    ]
    const worksheet = XLSX.utils.json_to_sheet(sampleData)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Students')
    XLSX.writeFile(workbook, 'students_sample.xlsx')
  }

  // Excel Upload
  const handleExcelUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = async (event) => {
      const workbook = XLSX.read(event.target.result, { type: 'binary' })
      const sheetName = workbook.SheetNames[0]
      const sheet = workbook.Sheets[sheetName]
      const jsonData = XLSX.utils.sheet_to_json(sheet)

      if (!jsonData[0]?.name || !jsonData[0]?.cnic || !jsonData[0]?.roll_number) {
        toast.error('Excel must have name, cnic, roll_number columns!')
        return
      }

      const studentsData = jsonData.map((row) => ({
        name: row.name,
        cnic: String(row.cnic),
        roll_number: String(row.roll_number),
        password: '',
      }))

     const { error } = await supabase.from('students').insert(studentsData)

if (error) {
  console.log('Supabase Error:', error.message, error.details, error.hint)
  toast.error(error.message)}
   else {
        toast.success(`${studentsData.length} students added successfully!`)
        fetchStudents()
      }
    }
    reader.readAsBinaryString(file)
  }

  // Add Admin
  const handleAddAdmin = async (e) => {
    e.preventDefault()
    const { error } = await supabase.from('admins').insert([adminForm])

    if (error) {
      toast.error('Failed to add admin!')
      return
    }

    toast.success('Admin added successfully!')
    setShowAddAdmin(false)
    setAdminForm({ name: '', username: '', password: '' })
  }

  // Reset Password
  const handleResetPassword = async (e) => {
    e.preventDefault()

    const { data, error } = await supabase
      .from('admins')
      .select('*')
      .eq('id', user?.id)
      .eq('password', resetForm.old_password)
      .single()

    if (error || !data) {
      toast.error('Old password is incorrect!')
      return
    }

    const { error: updateError } = await supabase
      .from('admins')
      .update({ password: resetForm.new_password })
      .eq('id', user?.id)

    if (updateError) {
      toast.error('Failed to reset password!')
      return
    }

    toast.success('Password reset successfully!')
    setShowResetPassword(false)
    setResetForm({ old_password: '', new_password: '' })
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto py-10 px-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Manage Students
          </h1>
          <div className="flex gap-3">
            <button
              onClick={() => setShowResetPassword(true)}
              className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 transition"
            >
              Reset Password
            </button>
            <button
              onClick={() => setShowAddAdmin(true)}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
            >
              Add New Admin
            </button>
          </div>
        </div>

        {/* Excel Upload */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Upload Students via Excel
          </h2>
          <p className="text-sm text-gray-500 mb-4">
            Excel file must have columns: <strong>name, cnic, roll_number</strong>
          </p>
          <div className="flex gap-3">
            <button
              onClick={downloadSampleExcel}
              className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200 transition"
            >
              Download Sample Excel
            </button>
            <label className="cursor-pointer bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition inline-block">
              Upload Excel File
              <input
                type="file"
                accept=".xlsx, .xls"
                onChange={handleExcelUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            All Students ({students.length})
          </h2>

          {loading ? (
            <div className="text-center py-10 text-gray-400">
              Loading students...
            </div>
          ) : students.length === 0 ? (
            <div className="text-center py-10 text-gray-400">
              No students added yet!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-600">
                    <th className="text-left px-4 py-3 rounded-l-lg">#</th>
                    <th className="text-left px-4 py-3">Name</th>
                    <th className="text-left px-4 py-3">CNIC</th>
                    <th className="text-left px-4 py-3">Roll Number</th>
                    <th className="text-left px-4 py-3 rounded-r-lg">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student, index) => (
                    <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-500">{index + 1}</td>
                      <td className="px-4 py-3 font-medium text-gray-800">{student.name}</td>
                      <td className="px-4 py-3 text-gray-600">{student.cnic}</td>
                      <td className="px-4 py-3 text-gray-600">{student.roll_number}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                          student.password
                            ? 'bg-green-100 text-green-600'
                            : 'bg-yellow-100 text-yellow-600'
                        }`}>
                          {student.password ? 'Registered' : 'Pending'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Add Admin Popup */}
      {showAddAdmin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Add New Admin</h2>
              <button
                onClick={() => setShowAddAdmin(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddAdmin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={adminForm.name}
                  onChange={(e) => setAdminForm({ ...adminForm, name: e.target.value })}
                  placeholder="Enter name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                <input
                  type="text"
                  value={adminForm.username}
                  onChange={(e) => setAdminForm({ ...adminForm, username: e.target.value })}
                  placeholder="Enter username"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  value={adminForm.password}
                  onChange={(e) => setAdminForm({ ...adminForm, password: e.target.value })}
                  placeholder="Enter password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddAdmin(false)}
                  className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
                >
                  Add Admin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reset Password Popup */}
      {showResetPassword && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Reset Password</h2>
              <button
                onClick={() => setShowResetPassword(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Old Password</label>
                <input
                  type="password"
                  value={resetForm.old_password}
                  onChange={(e) => setResetForm({ ...resetForm, old_password: e.target.value })}
                  placeholder="Enter old password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                <input
                  type="password"
                  value={resetForm.new_password}
                  onChange={(e) => setResetForm({ ...resetForm, new_password: e.target.value })}
                  placeholder="Enter new password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowResetPassword(false)}
                  className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                >
                  Reset Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default ManageStudents