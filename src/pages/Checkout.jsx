import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import {
  RiMapPinLine,
  RiCheckboxCircleFill,
  RiBankCardLine,
  RiWallet3Line,
  RiAddLine,
} from "react-icons/ri"
import Skeleton from "../components/Skeleton"

const INITIAL_ADDRESSES = [
  {
    id: "addr-1",
    label: "Home",
    name: "Aanya Kapoor",
    phone: "+91 98765 43210",
    address: "18, Lotus Enclave, MG Road, Bengaluru, Karnataka 560001",
    isDefault: true,
  },
  {
    id: "addr-2",
    label: "Work",
    name: "Aanya Kapoor",
    phone: "+91 98765 43210",
    address: "LuxeAura House, 4th Floor, Bandra West, Mumbai 400050",
    isDefault: false,
  },
]

const CART_ITEMS = [
  {
    id: "cart-001",
    name: "Aurora Gold Ring",
    price: 14500,
    quantity: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1516637090014-cb1ab0d08fc7?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "cart-002",
    name: "Eclipse Drop Earrings",
    price: 11200,
    quantity: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "cart-003",
    name: "Celestia Diamond Necklace",
    price: 28500,
    quantity: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=400&q=80",
  },
]

const Checkout = () => {
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES)
  const [selectedAddressId, setSelectedAddressId] = useState(
    INITIAL_ADDRESSES.find((address) => address.isDefault)?.id || ""
  )
  const [showNewAddress, setShowNewAddress] = useState(false)
  const [newAddress, setNewAddress] = useState({
    label: "",
    name: "",
    phone: "",
    pincode: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    landmark: "",
  })
  const [paymentMethod, setPaymentMethod] = useState("")
  const [coupon, setCoupon] = useState("")
  const [couponMessage, setCouponMessage] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  const subtotal = useMemo(
    () => CART_ITEMS.reduce((sum, item) => sum + item.price * item.quantity, 0),
    []
  )
    useEffect(() => {
      const timer = setTimeout(() => setIsLoading(false), 700)
      return () => clearTimeout(timer)
    }, [])
  const tax = Math.round(subtotal * 0.03)
  const shipping = subtotal >= 50000 ? 0 : 200
  const total = subtotal + tax + shipping

  const handleAddressSelect = (id) => {
    setSelectedAddressId(id)
  }

  const handleNewAddressChange = (event) => {
    const { name, value } = event.target
    setNewAddress((prev) => ({ ...prev, [name]: value }))
  }

  const handleSaveAddress = () => {
    const newItem = {
      id: `addr-${Date.now()}`,
      label: newAddress.label || "New",
      name: newAddress.name,
      phone: newAddress.phone,
      address: `${newAddress.address1} ${newAddress.address2}, ${newAddress.city}, ${newAddress.state} ${newAddress.pincode}`,
      isDefault: false,
    }
    setAddresses((prev) => [...prev, newItem])
    setSelectedAddressId(newItem.id)
    setShowNewAddress(false)
    setNewAddress({
      label: "",
      name: "",
      phone: "",
      pincode: "",
      address1: "",
      address2: "",
      city: "",
      state: "",
      landmark: "",
    })
  }

  const handleCouponApply = () => {
    if (coupon.trim().toUpperCase() === "LUXE10") {
      setCouponMessage("Coupon applied: 10% off")
    } else {
      setCouponMessage("Invalid coupon code")
    }
  }

  const isPlaceOrderDisabled = !selectedAddressId || !paymentMethod

  const handlePlaceOrder = () => {
    const orderId = `LA-${Math.floor(10000 + Math.random() * 90000)}`
    alert(`Order Placed Successfully! Order ID: ${orderId}`)
    console.log("Order placed", {
      orderId,
      selectedAddressId,
      paymentMethod,
      items: CART_ITEMS,
      total,
    })
  }

  return (
    <main className="bg-[#FAF7F2] text-[#2B2B2B]">
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <nav className="text-xs uppercase tracking-[0.2em] text-[#C6A75E]">
          <Link to="/" className="transition-all duration-300 hover:text-[#8B8659]">
            Home
          </Link>
          <span className="mx-2 text-[#E8E3DB]">/</span>
          <Link to="/cart" className="transition-all duration-300 hover:text-[#8B8659]">
            Cart
          </Link>
          <span className="mx-2 text-[#E8E3DB]">/</span>
          <span className="text-[#2B2B2B]">Checkout</span>
        </nav>
        <h1 className="mt-4 font-serif text-3xl font-semibold">Checkout</h1>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8">
            {/* Delivery Address */}
            <section className="rounded-2xl border border-[#E8E3DB] bg-white p-8 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-serif text-2xl font-semibold">
                  Select Delivery Address
                </h2>
                <button
                  type="button"
                  onClick={() => setShowNewAddress((prev) => !prev)}
                  className="flex items-center gap-2 rounded-full border border-[#C6A75E] px-4 py-2 text-sm font-semibold text-[#C6A75E] transition-all duration-300 hover:bg-[#C6A75E] hover:text-white"
                >
                  <RiAddLine className="h-4 w-4" />
                  Add New Address
                </button>
              </div>

              <div className="mt-6 space-y-4">
                {isLoading
                  ? Array.from({ length: 2 }).map((_, index) => (
                      <Skeleton key={`addr-skel-${index}`} className="h-24 w-full" />
                    ))
                  : addresses.map((address) => (
                      <button
                        key={address.id}
                        type="button"
                        onClick={() => handleAddressSelect(address.id)}
                        className={`w-full rounded-2xl border px-4 py-4 text-left transition-all duration-300 hover:shadow-md ${
                          selectedAddressId === address.id
                            ? "border-[#C6A75E] bg-[#FFFBF5]"
                            : "border-[#E8E3DB] bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-semibold text-[#2B2B2B]">
                              {address.label}
                            </p>
                            <p className="text-sm text-[#6B6B6B]">{address.name}</p>
                          </div>
                          {selectedAddressId === address.id && (
                            <RiCheckboxCircleFill className="h-5 w-5 text-[#C6A75E]" />
                          )}
                        </div>
                        <p className="mt-2 text-sm text-[#8B8B8B]">
                          {address.address}
                        </p>
                        <p className="mt-1 text-sm text-[#8B8B8B]">
                          {address.phone}
                        </p>
                      </button>
                    ))}
              </div>

              {showNewAddress && (
                <div className="mt-6 rounded-2xl border border-[#E8E3DB] bg-[#FFFBF5] p-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      name="label"
                      value={newAddress.label}
                      onChange={handleNewAddressChange}
                      placeholder="Label (Home/Work)"
                      className="rounded-full border border-[#E8E3DB] px-4 py-2 text-sm transition-all duration-300 focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/50"
                    />
                    <input
                      name="name"
                      value={newAddress.name}
                      onChange={handleNewAddressChange}
                      placeholder="Full Name"
                      className="rounded-full border border-[#E8E3DB] px-4 py-2 text-sm transition-all duration-300 focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/50"
                    />
                    <input
                      name="phone"
                      value={newAddress.phone}
                      onChange={handleNewAddressChange}
                      placeholder="Phone"
                      className="rounded-full border border-[#E8E3DB] px-4 py-2 text-sm transition-all duration-300 focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/50"
                    />
                    <input
                      name="pincode"
                      value={newAddress.pincode}
                      onChange={handleNewAddressChange}
                      placeholder="Pincode"
                      className="rounded-full border border-[#E8E3DB] px-4 py-2 text-sm transition-all duration-300 focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/50"
                    />
                    <input
                      name="address1"
                      value={newAddress.address1}
                      onChange={handleNewAddressChange}
                      placeholder="Address Line 1"
                      className="rounded-full border border-[#E8E3DB] px-4 py-2 text-sm transition-all duration-300 focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/50 sm:col-span-2"
                    />
                    <input
                      name="address2"
                      value={newAddress.address2}
                      onChange={handleNewAddressChange}
                      placeholder="Address Line 2"
                      className="rounded-full border border-[#E8E3DB] px-4 py-2 text-sm transition-all duration-300 focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/50 sm:col-span-2"
                    />
                    <input
                      name="city"
                      value={newAddress.city}
                      onChange={handleNewAddressChange}
                      placeholder="City"
                      className="rounded-full border border-[#E8E3DB] px-4 py-2 text-sm transition-all duration-300 focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/50"
                    />
                    <input
                      name="state"
                      value={newAddress.state}
                      onChange={handleNewAddressChange}
                      placeholder="State"
                      className="rounded-full border border-[#E8E3DB] px-4 py-2 text-sm transition-all duration-300 focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/50"
                    />
                    <input
                      name="landmark"
                      value={newAddress.landmark}
                      onChange={handleNewAddressChange}
                      placeholder="Landmark (optional)"
                      className="rounded-full border border-[#E8E3DB] px-4 py-2 text-sm transition-all duration-300 focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/50 sm:col-span-2"
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleSaveAddress}
                      className="rounded-full bg-[#C6A75E] px-6 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#A68D47] hover:shadow-lg"
                    >
                      Save Address
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowNewAddress(false)}
                      className="rounded-full border border-[#E8E3DB] px-6 py-2 text-sm font-semibold text-[#2B2B2B]"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="button"
                  className="rounded-full bg-[#C6A75E] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#A68D47] hover:shadow-lg"
                >
                  Deliver Here
                </button>
              </div>
            </section>

            {/* Payment Method */}
            <section className="rounded-2xl border border-[#E8E3DB] bg-white p-8 shadow-md">
              <h2 className="font-serif text-2xl font-semibold">Payment Method</h2>
              <div className="mt-6 space-y-4">
                <label className="flex items-center gap-3 rounded-2xl border border-[#E8E3DB] px-4 py-3">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                  />
                  <RiWallet3Line className="h-5 w-5 text-[#C6A75E]" />
                  <span className="text-sm font-semibold">Cash on Delivery</span>
                </label>

                <label className="flex items-center gap-3 rounded-2xl border border-[#E8E3DB] px-4 py-3">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                  />
                  <RiBankCardLine className="h-5 w-5 text-[#C6A75E]" />
                  <span className="text-sm font-semibold">Credit / Debit Card</span>
                </label>

                {paymentMethod === "card" && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      placeholder="Card Number"
                      className="rounded-full border border-[#E8E3DB] px-4 py-2 text-sm transition-all duration-300 focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/50 sm:col-span-2"
                    />
                    <input
                      placeholder="Name on Card"
                      className="rounded-full border border-[#E8E3DB] px-4 py-2 text-sm transition-all duration-300 focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/50 sm:col-span-2"
                    />
                    <input
                      placeholder="MM/YY"
                      className="rounded-full border border-[#E8E3DB] px-4 py-2 text-sm transition-all duration-300 focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/50"
                    />
                    <input
                      placeholder="CVV"
                      type="password"
                      className="rounded-full border border-[#E8E3DB] px-4 py-2 text-sm transition-all duration-300 focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/50"
                    />
                  </div>
                )}

                <label className="flex items-center gap-3 rounded-2xl border border-[#E8E3DB] px-4 py-3">
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === "upi"}
                    onChange={() => setPaymentMethod("upi")}
                  />
                  <RiMapPinLine className="h-5 w-5 text-[#C6A75E]" />
                  <span className="text-sm font-semibold">UPI</span>
                </label>

                {paymentMethod === "upi" && (
                  <input
                    placeholder="UPI ID"
                    className="rounded-full border border-[#E8E3DB] px-4 py-2 text-sm transition-all duration-300 focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/50"
                  />
                )}
              </div>
            </section>

            <button
              type="button"
              disabled={isPlaceOrderDisabled}
              onClick={handlePlaceOrder}
              className="w-full rounded-full bg-[#C6A75E] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#A68D47] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
            >
              Place Order
            </button>
          </div>

          {/* Order Summary */}
          <aside className="h-fit rounded-2xl border border-[#E8E3DB] bg-white p-8 shadow-md lg:sticky lg:top-24">
            <h2 className="font-serif text-2xl font-semibold">Order Summary</h2>

            <div className="mt-6 space-y-4">
              {isLoading
                ? Array.from({ length: 3 }).map((_, index) => (
                    <div key={`sum-skel-${index}`} className="flex gap-4">
                      <Skeleton className="h-16 w-16" />
                      <div className="flex-1">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="mt-2 h-3 w-1/2" />
                      </div>
                    </div>
                  ))
                : CART_ITEMS.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        loading="lazy"
                        className="h-16 w-16 rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-[#2B2B2B]">
                          {item.name}
                        </p>
                        <p className="mt-2 text-sm text-[#6B6B6B]">
                          {item.quantity} × ₹{item.price.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                  ))}
            </div>

            <div className="mt-6 space-y-3 text-sm text-[#6B6B6B]">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-[#2B2B2B]">
                  ₹{subtotal.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>GST (3%)</span>
                <span className="font-semibold text-[#2B2B2B]">
                  ₹{tax.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Shipping</span>
                <span className="font-semibold text-[#2B2B2B]">
                  {shipping === 0 ? "Free" : `₹${shipping.toLocaleString("en-IN")}`}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#E8E3DB] pt-3 text-base">
                <span>Total</span>
                <span className="font-semibold text-[#2B2B2B]">
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="mt-6">
              <label className="text-xs font-semibold uppercase tracking-wide text-[#8B8B8B]">
                Apply Coupon
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  type="text"
                  value={coupon}
                  onChange={(event) => setCoupon(event.target.value)}
                  placeholder="Enter code"
                  className="flex-1 rounded-full border border-[#E8E3DB] px-4 py-2 text-sm transition-all duration-300 focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/50"
                />
                <button
                  type="button"
                  onClick={handleCouponApply}
                  className="rounded-full border border-[#E8E3DB] px-4 py-2 text-sm font-semibold text-[#2B2B2B] transition-all duration-300 hover:border-[#C6A75E] hover:text-[#C6A75E]"
                >
                  Apply
                </button>
              </div>
              {couponMessage && (
                <p className="mt-2 text-xs font-semibold text-[#6B6B6B]">
                  {couponMessage}
                </p>
              )}
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default Checkout

/* Usage Example:
import Checkout from "./pages/Checkout"

<Route path="/checkout" element={<Checkout />} />
*/
