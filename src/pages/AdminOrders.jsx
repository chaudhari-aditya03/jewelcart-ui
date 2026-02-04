import { useEffect, useState } from "react"
import { Navigate } from "react-router-dom"
import {
  RiSearchLine,
  RiEyeLine,
  RiCheckLine,
  RiTruckLine,
  RiCloseLine,
  RiTimeLine,
  RiShoppingBagLine
} from "react-icons/ri"
import { useAuth } from "../context/AuthContext"
import { adminAPI } from "../api"

const AdminOrders = () => {
  const { user, isAuthenticated } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [updating, setUpdating] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    if (isAuthenticated && user?.role === 'admin') {
      loadOrders()
    }
  }, [isAuthenticated, user])

  const loadOrders = async () => {
    try {
      setLoading(true)
      const response = await adminAPI.getAllOrders()
      setOrders(response.data)
    } catch (err) {
      console.error("Failed to load orders:", err)
      setErrorMessage("Failed to load orders")
    } finally {
      setLoading(false)
    }
  }

  const viewOrderDetails = async (orderId) => {
    try {
      const response = await adminAPI.getOrderDetails(orderId)
      setSelectedOrder(response.data)
      setShowModal(true)
    } catch (err) {
      console.error("Failed to load order details:", err)
      setErrorMessage("Failed to load order details")
    }
  }

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      setUpdating(true)
      await adminAPI.updateOrderStatus(orderId, newStatus)
      setSuccessMessage(`Order status updated to ${newStatus}`)
      loadOrders()
      if (selectedOrder) {
        viewOrderDetails(orderId)
      }
      setTimeout(() => setSuccessMessage(""), 3000)
    } catch (err) {
      setErrorMessage(err.message || "Failed to update order status")
      setTimeout(() => setErrorMessage(""), 3000)
    } finally {
      setUpdating(false)
    }
  }

  const updatePaymentStatus = async (orderId, newStatus) => {
    try {
      setUpdating(true)
      await adminAPI.updatePaymentStatus(orderId, newStatus)
      setSuccessMessage(`Payment status updated to ${newStatus}`)
      loadOrders()
      if (selectedOrder) {
        viewOrderDetails(orderId)
      }
      setTimeout(() => setSuccessMessage(""), 3000)
    } catch (err) {
      setErrorMessage(err.message || "Failed to update payment status")
      setTimeout(() => setErrorMessage(""), 3000)
    } finally {
      setUpdating(false)
    }
  }

  if (!isAuthenticated || user?.role !== 'admin') {
    return <Navigate to="/login" replace />
  }

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.order_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer_email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = !statusFilter || order.order_status === statusFilter
    return matchesSearch && matchesStatus
  })

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700'
      case 'processing': return 'bg-blue-100 text-blue-700'
      case 'shipped': return 'bg-purple-100 text-purple-700'
      case 'delivered': return 'bg-green-100 text-green-700'
      case 'cancelled': return 'bg-red-100 text-red-700'
      default: return 'bg-neutral-100 text-neutral-700'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <RiTimeLine />
      case 'processing': return <RiShoppingBagLine />
      case 'shipped': return <RiTruckLine />
      case 'delivered': return <RiCheckLine />
      case 'cancelled': return <RiCloseLine />
      default: return <RiTimeLine />
    }
  }

  return (
    <div className="min-h-screen bg-[#FFFFF5] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2A2A2A] to-[#4A4A4A] text-white py-8 px-6">
        <div className="mx-auto max-w-7xl">
          <h1 className="font-serif text-3xl font-bold mb-2">Order Management</h1>
          <p className="text-neutral-300">View and manage customer orders</p>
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

        {/* Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-md mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <RiSearchLine className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4A4A4A]" />
                <input
                  type="text"
                  placeholder="Search by order number, customer name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-neutral-200 rounded-full focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50"
                />
              </div>
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-6 py-3 border border-neutral-200 rounded-full focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50"
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Orders List */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-md animate-pulse">
                <div className="h-6 bg-neutral-200 rounded w-1/3 mb-4"></div>
                <div className="h-4 bg-neutral-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map(order => (
              <div key={order.id} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-lg text-[#2A2A2A]">{order.order_number}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${getStatusColor(order.order_status)}`}>
                        {getStatusIcon(order.order_status)}
                        {order.order_status}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        order.payment_status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {order.payment_status}
                      </span>
                    </div>
                    <p className="text-sm text-[#4A4A4A] mb-1">
                      <span className="font-semibold">Customer:</span> {order.customer_name}
                    </p>
                    <p className="text-sm text-[#4A4A4A] mb-1">
                      <span className="font-semibold">Email:</span> {order.customer_email}
                    </p>
                    <p className="text-sm text-[#4A4A4A]">
                      <span className="font-semibold">Date:</span> {formatDate(order.created_at)}
                    </p>
                  </div>

                  <div className="text-left lg:text-right">
                    <p className="text-2xl font-bold text-[#D4AF37] mb-2">
                      {formatCurrency(order.total_amount)}
                    </p>
                    <p className="text-sm text-[#4A4A4A] mb-4">
                      {order.total_items} item{order.total_items > 1 ? 's' : ''}
                    </p>
                    <button
                      onClick={() => viewOrderDetails(order.id)}
                      className="flex items-center gap-2 px-6 py-2 bg-[#D4AF37] text-[#2A2A2A] rounded-full font-semibold hover:bg-[#C9A227] transition-all"
                    >
                      <RiEyeLine />
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && filteredOrders.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl shadow-md">
            <p className="text-[#4A4A4A] text-lg">No orders found</p>
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {showModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-4xl w-full my-8">
            <div className="sticky top-0 bg-white border-b border-neutral-200 p-6 flex items-center justify-between rounded-t-2xl">
              <div>
                <h2 className="text-2xl font-bold text-[#2A2A2A]">{selectedOrder.order_number}</h2>
                <p className="text-sm text-[#4A4A4A]">Order Details</p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-neutral-100 rounded-full transition-all"
              >
                <RiCloseLine className="text-2xl" />
              </button>
            </div>

            <div className="p-6 max-h-[70vh] overflow-y-auto">
              {/* Customer Info */}
              <div className="mb-6 p-4 bg-[#FFFFF5] rounded-xl">
                <h3 className="font-bold text-[#2A2A2A] mb-3">Customer Information</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-[#4A4A4A]">Name</p>
                    <p className="font-semibold text-[#2A2A2A]">{selectedOrder.customer_name}</p>
                  </div>
                  <div>
                    <p className="text-[#4A4A4A]">Email</p>
                    <p className="font-semibold text-[#2A2A2A]">{selectedOrder.customer_email}</p>
                  </div>
                  <div>
                    <p className="text-[#4A4A4A]">Phone</p>
                    <p className="font-semibold text-[#2A2A2A]">{selectedOrder.customer_phone || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-[#4A4A4A]">Order Date</p>
                    <p className="font-semibold text-[#2A2A2A]">{formatDate(selectedOrder.created_at)}</p>
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="mb-6 p-4 bg-[#FFFFF5] rounded-xl">
                <h3 className="font-bold text-[#2A2A2A] mb-3">Shipping Address</h3>
                <p className="text-sm text-[#2A2A2A]">
                  {selectedOrder.shipping_address || 'No shipping address provided'}
                </p>
              </div>

              {/* Order Items */}
              <div className="mb-6">
                <h3 className="font-bold text-[#2A2A2A] mb-3">Order Items</h3>
                <div className="space-y-3">
                  {selectedOrder.items?.map(item => (
                    <div key={item.id} className="flex items-center gap-4 p-4 bg-[#FFFFF5] rounded-xl">
                      <img
                        src={item.image_url}
                        alt={item.product_name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-[#2A2A2A]">{item.product_name}</p>
                        <p className="text-sm text-[#4A4A4A]">
                          Quantity: {item.quantity} × {formatCurrency(item.price)}
                        </p>
                      </div>
                      <p className="font-bold text-[#D4AF37]">
                        {formatCurrency(item.subtotal)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className="mb-6 p-4 bg-[#FFFFF5] rounded-xl">
                <div className="flex justify-between mb-2">
                  <span className="text-[#4A4A4A]">Subtotal</span>
                  <span className="font-semibold text-[#2A2A2A]">{formatCurrency(selectedOrder.total_amount)}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-[#4A4A4A]">Shipping</span>
                  <span className="font-semibold text-[#2A2A2A]">Free</span>
                </div>
                <div className="border-t border-neutral-200 pt-2 mt-2">
                  <div className="flex justify-between">
                    <span className="font-bold text-[#2A2A2A]">Total</span>
                    <span className="font-bold text-xl text-[#D4AF37]">{formatCurrency(selectedOrder.total_amount)}</span>
                  </div>
                </div>
              </div>

              {/* Status Management */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">
                    Order Status
                  </label>
                  <select
                    value={selectedOrder.order_status}
                    onChange={(e) => updateOrderStatus(selectedOrder.id, e.target.value)}
                    disabled={updating || selectedOrder.order_status === 'cancelled'}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 disabled:bg-neutral-100"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">
                    Payment Status
                  </label>
                  <select
                    value={selectedOrder.payment_status}
                    onChange={(e) => updatePaymentStatus(selectedOrder.id, e.target.value)}
                    disabled={updating}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 disabled:bg-neutral-100"
                  >
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="failed">Failed</option>
                    <option value="refunded">Refunded</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminOrders
