import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { RiDeleteBin6Line, RiSubtractLine, RiAddLine } from "react-icons/ri"
import Skeleton from "../components/Skeleton"

const DEFAULT_CART = [
  {
    id: "cart-001",
    productId: "p-001",
    name: "Aurora Gold Ring",
    price: 14500,
    quantity: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1516637090014-cb1ab0d08fc7?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "cart-002",
    productId: "p-004",
    name: "Eclipse Drop Earrings",
    price: 11200,
    quantity: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "cart-003",
    productId: "p-002",
    name: "Celestia Diamond Necklace",
    price: 28500,
    quantity: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=80",
  },
]

const Cart = () => {
  const [items, setItems] = useState(DEFAULT_CART)
  const [coupon, setCoupon] = useState("")
  const [couponMessage, setCouponMessage] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem("luxe-cart")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) setItems(parsed)
      } catch (error) {
        console.error("Failed to parse cart", error)
      }
    }
    const timer = setTimeout(() => setIsLoading(false), 700)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    localStorage.setItem("luxe-cart", JSON.stringify(items))
  }, [items])

  const updateQuantity = (id, delta) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, Math.min(10, item.quantity + delta)),
            }
          : item
      )
    )
  }

  const handleQuantityInput = (id, value) => {
    const nextValue = Math.max(1, Math.min(10, Number(value || 1)))
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: nextValue } : item))
    )
  }

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const handleCouponApply = () => {
    if (coupon.trim().toUpperCase() === "LUXE10") {
      setCouponMessage("Coupon applied: 10% off")
    } else {
      setCouponMessage("Invalid coupon code")
    }
  }

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  )
  const tax = Math.round(subtotal * 0.03)
  const shipping = subtotal >= 50000 || subtotal === 0 ? 0 : 200
  const total = subtotal + tax + shipping

  return (
    <main className="bg-[#FAF7F2] text-[#2B2B2B]">
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <nav className="text-xs uppercase tracking-[0.2em] text-[#C6A75E]">
          <Link to="/" className="transition-all duration-300 hover:text-[#A88C3A]">
            Home
          </Link>
          <span className="mx-2 text-[#E8E3DB]">/</span>
          <span className="text-[#2B2B2B]">Cart</span>
        </nav>
        <h1 className="mt-4 font-serif text-3xl font-semibold text-[#2B2B2B]">Your Cart</h1>
      </section>

      {isLoading ? (
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={`cart-skel-${index}`}
                  className="rounded-2xl border border-[#E8E3DB] bg-white p-4 shadow-sm"
                >
                  <Skeleton className="h-28 w-28" />
                  <Skeleton className="mt-4 h-4 w-2/3" />
                  <Skeleton className="mt-2 h-3 w-1/2" />
                  <Skeleton className="mt-4 h-10 w-full" />
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-[#E8E3DB] bg-white p-6 shadow-sm">
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="mt-4 h-4 w-full" />
              <Skeleton className="mt-2 h-4 w-2/3" />
              <Skeleton className="mt-6 h-10 w-full" />
            </div>
          </div>
        </section>
      ) : items.length === 0 ? (
        <section className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-16 text-center">
          <div className="h-40 w-40 rounded-full bg-[#F5F1E8]" aria-hidden="true" />
          <div>
            <p className="text-lg font-semibold text-[#2B2B2B]">Your cart is empty</p>
            <p className="mt-2 text-sm text-[#4A4A4A]">
              Explore the latest LuxeAura collections and add your favorites.
            </p>
          </div>
          <Link
            to="/shop"
            className="rounded-full bg-[#C6A75E] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#A88C3A] hover:shadow-lg"
          >
            Continue Shopping
          </Link>
        </section>
      ) : (
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col gap-4 rounded-2xl border border-[#E8E3DB] bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-md sm:flex-row"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    loading="lazy"
                    className="h-28 w-28 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col gap-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <Link
                          to={`/product/${item.productId}`}
                          className="text-base font-semibold text-[#2B2B2B] transition-all duration-300 hover:text-[#C6A75E]"
                        >
                          {item.name}
                        </Link>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeItem(item.id)}
                        className="rounded-full border border-[#E8E3DB] p-2 text-[#4A4A4A] transition-all duration-300 hover:border-[#C6A75E] hover:text-[#C6A75E] hover:scale-110"
                      >
                        <RiDeleteBin6Line className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center rounded-full border border-[#E8E3DB] px-2 py-1">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="rounded-full p-2 text-[#4A4A4A] transition-all duration-300 active:scale-95"
                        >
                          <RiSubtractLine className="h-4 w-4" />
                        </button>
                        <input
                          type="number"
                          min={1}
                          max={10}
                          value={item.quantity}
                          onChange={(event) =>
                            handleQuantityInput(item.id, event.target.value)
                          }
                          className="w-12 bg-transparent text-center text-sm font-semibold text-[#2B2B2B] focus:outline-none"
                        />
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="rounded-full p-2 text-[#4A4A4A] transition-all duration-300 active:scale-95"
                        >
                          <RiAddLine className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="text-sm text-[#4A4A4A]">
                        <span className="mr-2">₹{item.price.toLocaleString("en-IN")}</span>
                        <span className="font-semibold text-[#2B2B2B]">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="h-fit rounded-2xl border border-[#E8E3DB] bg-white p-6 shadow-sm md:sticky md:top-24">
              <h2 className="text-lg font-semibold text-[#2B2B2B]">Order Summary</h2>
              <div className="mt-4 space-y-3 text-sm text-[#4A4A4A]">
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
                <label className="text-xs font-semibold uppercase tracking-wide text-[#4A4A4A]">
                  Coupon Code
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={coupon}
                    onChange={(event) => setCoupon(event.target.value)}
                    placeholder="Enter code"
                    aria-label="Coupon code"
                    className="flex-1 rounded-full border border-[#E8E3DB] px-4 py-2 text-sm text-[#2B2B2B] placeholder-[#4A4A4A] transition-all duration-300 focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/20"
                  />
                  <button
                    type="button"
                    onClick={handleCouponApply}
                    className="rounded-full border border-[#E8E3DB] px-4 py-2 text-sm font-semibold text-[#4A4A4A] transition-all duration-300 hover:border-[#C6A75E] hover:text-[#C6A75E]"
                  >
                    Apply
                  </button>
                </div>
                {couponMessage && (
                  <p className="mt-2 text-xs font-semibold text-[#4A4A4A]">
                    {couponMessage}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  to="/checkout"
                  className="rounded-full bg-[#C6A75E] px-6 py-3 text-center text-sm font-semibold text-white transition-all duration-300 hover:bg-[#A88C3A] hover:shadow-md"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  to="/shop"
                  className="text-center text-sm font-semibold text-[#C6A75E] transition-all duration-300 hover:text-[#A88C3A]"
                >
                  Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        </section>
      )}
    </main>
  )
}

export default Cart

/* Usage Example:
import Cart from "./pages/Cart"

<Route path="/cart" element={<Cart />} />
*/
