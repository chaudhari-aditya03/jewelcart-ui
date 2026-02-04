import { useEffect, useState } from "react"
import { Link, Navigate } from "react-router-dom"
import { 
  RiDashboardLine, 
  RiShoppingBag3Line, 
  RiShoppingCartLine, 
  RiUserLine,
  RiMoneyDollarCircleLine,
  RiBarChartBoxLine,
  RiArrowUpLine,
  RiArrowDownLine,
  RiAlertLine
} from "react-icons/ri"
import { useAuth } from "../context/AuthContext"
import { adminAPI } from "../api"

const AdminDashboard = () => {
  const { user, isAuthenticated, loading: authLoading } = useAuth()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    if (isAuthenticated && user?.role === 'admin') {
      loadDashboardData()
    }
  }, [isAuthenticated, user])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      const response = await adminAPI.getStats()
      setStats(response.data)
    } catch (err) {
      setError("Failed to load dashboard data")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFFF5]">
        <div className="text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#D4AF37] border-t-transparent mx-auto"></div>
          <p className="mt-4 text-[#4A4A4A]">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated || user?.role !== 'admin') {
    return <Navigate to="/login" replace />
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFFF5] p-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <div className="h-8 w-64 bg-neutral-200 rounded animate-pulse"></div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-md">
                <div className="h-6 w-24 bg-neutral-200 rounded animate-pulse mb-4"></div>
                <div className="h-10 w-32 bg-neutral-200 rounded animate-pulse"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#FFFFF5] p-6">
        <div className="mx-auto max-w-7xl">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
            <RiAlertLine className="text-red-500 text-4xl mx-auto mb-4" />
            <p className="text-red-700">{error}</p>
            <button
              onClick={loadDashboardData}
              className="mt-4 px-6 py-2 bg-[#D4AF37] text-[#2A2A2A] rounded-full font-semibold hover:bg-[#C9A227] transition-all"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    )
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const { overview, recent_orders, low_stock, monthly_revenue, top_products } = stats

  return (
    <div className="min-h-screen bg-[#FFFFF5] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2A2A2A] to-[#4A4A4A] text-white py-8 px-6">
        <div className="mx-auto max-w-7xl">
          <h1 className="font-serif text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-neutral-300">Welcome back, {user?.name}</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 -mt-8">
        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {/* Total Revenue */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-neutral-200">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-xl">
                <RiMoneyDollarCircleLine className="text-2xl text-green-600" />
              </div>
              <span className="flex items-center text-green-600 text-sm font-semibold">
                <RiArrowUpLine className="mr-1" />
                +12.5%
              </span>
            </div>
            <p className="text-sm text-[#4A4A4A] mb-1">Total Revenue</p>
            <p className="text-2xl font-bold text-[#2A2A2A]">
              {formatCurrency(overview.total_revenue)}
            </p>
          </div>

          {/* Total Orders */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-neutral-200">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-xl">
                <RiShoppingCartLine className="text-2xl text-blue-600" />
              </div>
              <span className="flex items-center text-blue-600 text-sm font-semibold">
                <RiArrowUpLine className="mr-1" />
                +8.2%
              </span>
            </div>
            <p className="text-sm text-[#4A4A4A] mb-1">Total Orders</p>
            <p className="text-2xl font-bold text-[#2A2A2A]">{overview.total_orders}</p>
          </div>

          {/* Total Products */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-neutral-200">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-xl">
                <RiShoppingBag3Line className="text-2xl text-purple-600" />
              </div>
            </div>
            <p className="text-sm text-[#4A4A4A] mb-1">Total Products</p>
            <p className="text-2xl font-bold text-[#2A2A2A]">{overview.total_products}</p>
          </div>

          {/* Total Customers */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-neutral-200">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-orange-100 rounded-xl">
                <RiUserLine className="text-2xl text-orange-600" />
              </div>
              <span className="flex items-center text-orange-600 text-sm font-semibold">
                <RiArrowUpLine className="mr-1" />
                +15.3%
              </span>
            </div>
            <p className="text-sm text-[#4A4A4A] mb-1">Total Customers</p>
            <p className="text-2xl font-bold text-[#2A2A2A]">{overview.total_users}</p>
          </div>
        </div>

        {/* Pending Orders Alert */}
        {overview.pending_orders > 0 && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg mb-8">
            <div className="flex items-center">
              <RiAlertLine className="text-yellow-600 text-2xl mr-3" />
              <div>
                <p className="text-yellow-800 font-semibold">
                  You have {overview.pending_orders} pending order{overview.pending_orders > 1 ? 's' : ''}
                </p>
                <Link to="/admin/orders" className="text-yellow-700 text-sm hover:underline">
                  View pending orders →
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <Link
            to="/admin/products"
            className="bg-gradient-to-br from-[#D4AF37] to-[#C9A227] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all group"
          >
            <RiShoppingBag3Line className="text-4xl text-white mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Manage Products</h3>
            <p className="text-white/90 text-sm">Add, edit, or remove products from your catalog</p>
          </Link>

          <Link
            to="/admin/orders"
            className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all group"
          >
            <RiShoppingCartLine className="text-4xl text-white mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">View Orders</h3>
            <p className="text-white/90 text-sm">Manage and track customer orders</p>
          </Link>

          <Link
            to="/admin/users"
            className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all group"
          >
            <RiUserLine className="text-4xl text-white mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Manage Users</h3>
            <p className="text-white/90 text-sm">View and manage customer accounts</p>
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 mb-8">
          {/* Recent Orders */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-neutral-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#2A2A2A]">Recent Orders</h2>
              <Link
                to="/admin/orders"
                className="text-sm text-[#D4AF37] hover:text-[#C9A227] font-semibold"
              >
                View All →
              </Link>
            </div>
            <div className="space-y-4">
              {recent_orders.slice(0, 5).map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-4 bg-[#FFFFF5] rounded-xl hover:bg-neutral-50 transition-all"
                >
                  <div>
                    <p className="font-semibold text-[#2A2A2A]">{order.order_number}</p>
                    <p className="text-sm text-[#4A4A4A]">{order.customer_name}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-[#2A2A2A]">
                      {formatCurrency(order.total_amount)}
                    </p>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        order.order_status === 'pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : order.order_status === 'processing'
                          ? 'bg-blue-100 text-blue-700'
                          : order.order_status === 'shipped'
                          ? 'bg-purple-100 text-purple-700'
                          : order.order_status === 'delivered'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {order.order_status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Low Stock Alert */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-neutral-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#2A2A2A]">Low Stock Alert</h2>
              <Link
                to="/admin/products"
                className="text-sm text-[#D4AF37] hover:text-[#C9A227] font-semibold"
              >
                Manage →
              </Link>
            </div>
            <div className="space-y-4">
              {low_stock.length > 0 ? (
                low_stock.slice(0, 5).map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-4 bg-red-50 rounded-xl"
                  >
                    <div>
                      <p className="font-semibold text-[#2A2A2A]">{product.name}</p>
                      <p className="text-sm text-[#4A4A4A]">{product.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-red-600">{product.stock_quantity} left</p>
                      <p className="text-sm text-[#4A4A4A]">
                        {formatCurrency(product.price)}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-[#4A4A4A] py-8">All products are well stocked!</p>
              )}
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-neutral-200 mb-8">
          <h2 className="text-xl font-bold text-[#2A2A2A] mb-6">Top Selling Products</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {top_products.slice(0, 6).map((product, index) => (
              <div key={product.id} className="flex items-center gap-4 p-4 bg-[#FFFFF5] rounded-xl">
                <div className="relative">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="absolute -top-2 -left-2 bg-[#D4AF37] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </div>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-[#2A2A2A] text-sm">{product.name}</p>
                  <p className="text-xs text-[#4A4A4A]">{product.total_sold} sold</p>
                  <p className="text-sm font-bold text-[#D4AF37]">
                    {formatCurrency(product.total_revenue)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Revenue Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-neutral-200">
          <h2 className="text-xl font-bold text-[#2A2A2A] mb-6">Revenue Overview (Last 6 Months)</h2>
          <div className="space-y-4">
            {monthly_revenue.map((month) => {
              const maxRevenue = Math.max(...monthly_revenue.map(m => m.revenue))
              const percentage = (month.revenue / maxRevenue) * 100
              
              return (
                <div key={month.month}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-[#4A4A4A] font-medium">{month.month}</span>
                    <div className="text-right">
                      <span className="text-sm font-bold text-[#2A2A2A]">
                        {formatCurrency(month.revenue)}
                      </span>
                      <span className="text-xs text-[#4A4A4A] ml-2">({month.orders} orders)</span>
                    </div>
                  </div>
                  <div className="h-3 bg-neutral-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#D4AF37] to-[#C9A227] rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
