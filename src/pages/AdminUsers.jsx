import { useEffect, useState } from "react"
import { Navigate } from "react-router-dom"
import {
  RiSearchLine,
  RiUserLine,
  RiMailLine,
  RiPhoneLine,
  RiShieldCheckLine,
  RiShieldLine,
  RiCheckboxCircleLine,
  RiCloseCircleLine
} from "react-icons/ri"
import { useAuth } from "../context/AuthContext"
import { adminAPI } from "../api"

const AdminUsers = () => {
  const { user, isAuthenticated } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [successMessage, setSuccessMessage] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    if (isAuthenticated && user?.role === 'admin') {
      loadUsers()
    }
  }, [isAuthenticated, user])

  const loadUsers = async () => {
    try {
      setLoading(true)
      const response = await adminAPI.getAllUsers()
      setUsers(response.data)
    } catch (err) {
      console.error("Failed to load users:", err)
      setErrorMessage("Failed to load users")
    } finally {
      setLoading(false)
    }
  }

  const toggleUserStatus = async (userId, currentStatus) => {
    try {
      await adminAPI.toggleUserStatus(userId)
      setSuccessMessage(`User ${currentStatus ? 'deactivated' : 'activated'} successfully`)
      loadUsers()
      setTimeout(() => setSuccessMessage(""), 3000)
    } catch (err) {
      setErrorMessage(err.message || "Failed to update user status")
      setTimeout(() => setErrorMessage(""), 3000)
    }
  }

  if (!isAuthenticated || user?.role !== 'admin') {
    return <Navigate to="/login" replace />
  }

  const filteredUsers = users.filter(u => {
    const matchesSearch = 
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (u.phone && u.phone.includes(searchTerm))
    const matchesRole = !roleFilter || u.role === roleFilter
    const matchesStatus = 
      statusFilter === '' || 
      (statusFilter === 'active' && u.is_active) ||
      (statusFilter === 'inactive' && !u.is_active)
    return matchesSearch && matchesRole && matchesStatus
  })

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const stats = {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.is_active).length,
    admins: users.filter(u => u.role === 'admin').length,
    customers: users.filter(u => u.role === 'customer').length
  }

  return (
    <div className="min-h-screen bg-[#FFFFF5] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2A2A2A] to-[#4A4A4A] text-white py-8 px-6">
        <div className="mx-auto max-w-7xl">
          <h1 className="font-serif text-3xl font-bold mb-2">User Management</h1>
          <p className="text-neutral-300">Manage customer accounts and permissions</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Success/Error Messages */}
        {successMessage && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl">
            {successMessage}
          </div>
        )}
        {errorMessage && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
            {errorMessage}
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-4 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-xl">
                <RiUserLine className="text-2xl text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-[#4A4A4A]">Total Users</p>
                <p className="text-2xl font-bold text-[#2A2A2A]">{stats.totalUsers}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-xl">
                <RiCheckboxCircleLine className="text-2xl text-green-600" />
              </div>
              <div>
                <p className="text-sm text-[#4A4A4A]">Active</p>
                <p className="text-2xl font-bold text-[#2A2A2A]">{stats.activeUsers}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-xl">
                <RiShieldCheckLine className="text-2xl text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-[#4A4A4A]">Admins</p>
                <p className="text-2xl font-bold text-[#2A2A2A]">{stats.admins}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-100 rounded-xl">
                <RiShieldLine className="text-2xl text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-[#4A4A4A]">Customers</p>
                <p className="text-2xl font-bold text-[#2A2A2A]">{stats.customers}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-md mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <RiSearchLine className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4A4A4A]" />
                <input
                  type="text"
                  placeholder="Search by name, email or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-neutral-200 rounded-full focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50"
                />
              </div>
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-6 py-3 border border-neutral-200 rounded-full focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50"
            >
              <option value="">All Roles</option>
              <option value="admin">Admin</option>
              <option value="customer">Customer</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-6 py-3 border border-neutral-200 rounded-full focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50"
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          {loading ? (
            <div className="p-12 text-center">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#D4AF37] border-t-transparent mx-auto"></div>
              <p className="mt-4 text-[#4A4A4A]">Loading users...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#FFFFF5] border-b border-neutral-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-[#2A2A2A]">User</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-[#2A2A2A]">Contact</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-[#2A2A2A]">Role</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-[#2A2A2A]">Joined</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-[#2A2A2A]">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-[#2A2A2A]">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {filteredUsers.map(u => (
                    <tr key={u.id} className="hover:bg-[#FFFFF5] transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#C9A227] rounded-full flex items-center justify-center text-white font-bold">
                            {u.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold text-[#2A2A2A]">{u.name}</p>
                            <p className="text-sm text-[#4A4A4A]">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-[#4A4A4A]">
                          <RiPhoneLine />
                          {u.phone || 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 w-fit ${
                          u.role === 'admin' 
                            ? 'bg-purple-100 text-purple-700' 
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {u.role === 'admin' ? <RiShieldCheckLine /> : <RiShieldLine />}
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-[#4A4A4A]">
                        {formatDate(u.created_at)}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 w-fit ${
                          u.is_active 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {u.is_active ? <RiCheckboxCircleLine /> : <RiCloseCircleLine />}
                          {u.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {u.id !== user?.id && (
                          <button
                            onClick={() => toggleUserStatus(u.id, u.is_active)}
                            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                              u.is_active
                                ? 'bg-red-100 text-red-700 hover:bg-red-200'
                                : 'bg-green-100 text-green-700 hover:bg-green-200'
                            }`}
                          >
                            {u.is_active ? 'Deactivate' : 'Activate'}
                          </button>
                        )}
                        {u.id === user?.id && (
                          <span className="text-xs text-[#4A4A4A] italic">You</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!loading && filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[#4A4A4A] text-lg">No users found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminUsers
