import { useEffect, useState } from "react"
import { Navigate, useNavigate } from "react-router-dom"
import {
  RiLogoutBoxLine,
  RiMapPinLine,
  RiMenu3Line,
  RiBox2Line,
  RiUser3Line,
  RiCloseLine,
} from "react-icons/ri"
import { useAuth } from "../context/AuthContext"
import { authAPI, ordersAPI } from "../api"

const MENU_ITEMS = [
  { id: "profile", label: "Profile", icon: RiUser3Line },
  { id: "orders", label: "Orders", icon: RiBox2Line },
  { id: "addresses", label: "Addresses", icon: RiMapPinLine },
  { id: "logout", label: "Logout", icon: RiLogoutBoxLine },
]

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState("profile")
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [profile, setProfile] = useState(null)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuth()

  useEffect(() => {
    if (!isAuthenticated) return

    const loadDashboardData = async () => {
      try {
        setLoading(true)
        setError("")
        const [profileResponse, ordersResponse] = await Promise.all([
          authAPI.getProfile(),
          ordersAPI.getAll({ limit: 20 })
        ])
        setProfile(profileResponse.user)
        setOrders(ordersResponse.data || [])
      } catch (loadError) {
        console.error("Failed to load dashboard data:", loadError)
        setError("Failed to load dashboard data. Please try again.")
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [isAuthenticated])

  const handleMenuClick = (itemId) => {
    if (itemId === "logout") {
      logout()
      navigate("/login")
      return
    }
    setActiveSection(itemId)
    setIsMobileOpen(false)
  }

  const renderStatus = (status) => {
    const styles = {
      delivered: "bg-[#FAF7F2] text-[#C6A75E] border border-[#E8E3DB]",
      processing: "bg-[#FAF7F2] text-[#C6A75E] border border-[#E8E3DB]",
      cancelled: "bg-[#FAF7F2] text-[#9B8B6F] border border-[#E8E3DB]",
      pending: "bg-[#FAF7F2] text-[#9B8B6F] border border-[#E8E3DB]",
    }
    const normalizedStatus = status?.toLowerCase() || "pending"
    return (
      <span
        className={`rounded-full px-4 py-1 text-xs font-semibold ${styles[normalizedStatus]}`}
      >
        {status}
      </span>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  const displayName = profile?.name || user?.name || "Customer"
  const displayEmail = profile?.email || user?.email || ""
  const displayPhone = profile?.phone || "Not provided"
  const memberSince = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric",
      })
    : "--"

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#2B2B2B]">
      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C6A75E]">
              Account
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold">
              Hello, {displayName.split(" ")[0]}
            </h1>
          </div>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setIsMobileOpen(true)}
            className="flex items-center gap-2 rounded-full border border-[#E8E3DB] px-4 py-2 text-sm font-semibold text-[#2B2B2B] shadow-sm transition-all duration-300 hover:border-[#C6A75E] hover:text-[#C6A75E] lg:hidden"
          >
            <RiMenu3Line className="h-4 w-4" />
            Menu
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          <aside className="hidden lg:block">
            <div className="rounded-2xl border border-[#E8E3DB] bg-white p-6 shadow-sm">
              {MENU_ITEMS.map((item) => {
                const Icon = item.icon
                const isActive = activeSection === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleMenuClick(item.id)}
                    className={`mb-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "bg-[#C6A75E] text-white"
                        : "text-[#2B2B2B] hover:bg-[#FAF7F2]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </button>
                )
              })}
            </div>
          </aside>

          <div className="space-y-6">
            {loading && (
              <div className="rounded-2xl border border-[#E8E3DB] bg-white p-8 shadow-sm">
                <p className="text-sm text-[#6B6B6B]">Loading your dashboard...</p>
              </div>
            )}
            {error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {error}
              </div>
            )}
            {activeSection === "profile" && (
              <section className="rounded-2xl border border-[#E8E3DB] bg-white p-8 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C6A75E] text-lg font-semibold text-white">
                      {displayName
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-[#2B2B2B]">
                        {displayName}
                      </p>
                      <p className="text-sm text-[#6B6B6B]">
                        {displayEmail}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="rounded-full border border-[#C6A75E] px-5 py-2 text-sm font-semibold text-[#C6A75E] transition-all duration-300 hover:bg-[#C6A75E] hover:text-white"
                  >
                    Edit Profile
                  </button>
                </div>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.1em] text-[#9B8B6F]">Phone</p>
                    <p className="mt-1 text-sm font-semibold text-[#2B2B2B]">
                      {displayPhone}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.1em] text-[#9B8B6F]">
                      Member since
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#2B2B2B]">
                      {memberSince}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {activeSection === "orders" && (
              <section className="rounded-2xl border border-[#E8E3DB] bg-white p-8 shadow-sm">
                <h2 className="font-serif text-2xl font-semibold text-[#2B2B2B]">My Orders</h2>
                <div className="mt-4 rounded-xl bg-[#FFFBF5] border border-[#E8E3DB] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#C6A75E]">Fashion Jewelry Care</p>
                  <p className="mt-2 text-sm text-[#6B6B6B]">Keep your pieces away from water, perfumes, and chemicals. Store in a dry place to maintain their shine.</p>
                </div>
                <div className="mt-6 space-y-4">
                  {orders.length === 0 && !loading && (
                    <div className="rounded-xl border border-[#E8E3DB] bg-[#FAFAFA] px-6 py-4 text-sm text-[#6B6B6B]">
                      You haven't placed any orders yet.
                    </div>
                  )}
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E8E3DB] px-6 py-4 bg-[#FAFAFA]"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#2B2B2B]">
                          Order {order.order_number}
                        </p>
                        <p className="text-xs text-[#9B8B6F]">
                          {new Date(order.created_at).toLocaleDateString("en-IN")}
                        </p>
                      </div>
                      <div className="text-sm font-semibold text-[#2B2B2B]">
                        ₹{Number(order.total_amount).toLocaleString("en-IN")}
                      </div>
                      {renderStatus(order.order_status)}
                      <button
                        type="button"
                        onClick={() => console.log("View order", order.id)}
                        className="text-xs font-semibold text-[#C6A75E] hover:text-[#A68A4C] transition-colors"
                      >
                        View Details
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {activeSection === "addresses" && (
              <section className="rounded-2xl border border-[#E8E3DB] bg-white p-8 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="font-serif text-2xl font-semibold text-[#2B2B2B]">My Addresses</h2>
                  <button
                    type="button"
                    className="rounded-full border border-[#C6A75E] px-5 py-2 text-sm font-semibold text-[#C6A75E] transition-all duration-300 hover:bg-[#C6A75E] hover:text-white"
                  >
                    + Add New Address
                  </button>
                </div>
                <div className="mt-8 rounded-xl border border-[#E8E3DB] bg-[#FAFAFA] p-6 text-sm text-[#6B6B6B]">
                  No saved addresses yet.
                </div>
              </section>
            )}
          </div>
        </div>
      </section>

      {isMobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="absolute inset-0 bg-neutral-900/40"
            aria-hidden="true"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="relative ml-auto h-full w-full max-w-sm bg-white p-6 shadow-lg">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold text-[#2B2B2B]">Menu</h2>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setIsMobileOpen(false)}
                className="rounded-full border border-[#E8E3DB] p-2 text-[#2B2B2B] hover:bg-[#FAF7F2] transition-colors"
              >
                <RiCloseLine className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-2">
              {MENU_ITEMS.map((item) => {
                const Icon = item.icon
                const isActive = activeSection === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleMenuClick(item.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "bg-[#C6A75E] text-white"
                        : "text-[#2B2B2B] hover:bg-[#FAF7F2]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default Dashboard

/* Usage Example:
import Dashboard from "./pages/Dashboard"

<Route path="/dashboard" element={<Dashboard />} />
*/
