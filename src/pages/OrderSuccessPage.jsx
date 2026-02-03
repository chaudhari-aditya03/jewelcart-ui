import { Link } from "react-router-dom"
import {
  RiCheckboxCircleFill,
  RiFileList3Line,
  RiMapPinLine,
  RiShoppingBag3Line,
} from "react-icons/ri"

const ORDER_DETAILS = {
  id: "#LA-ORD-987654",
  orderDate: new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }),
  deliveryDate: "Expected by 15 February 2026",
  paymentMethod: "Cash on Delivery",
  address: "18, Lotus Enclave, MG Road, Bengaluru, Karnataka 560001",
}

const ORDER_ITEMS = [
  {
    id: "item-001",
    name: "Aurora Gold Ring",
    quantity: 1,
    price: 14500,
    imageUrl:
      "https://images.unsplash.com/photo-1516637090014-cb1ab0d08fc7?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "item-002",
    name: "Eclipse Drop Earrings",
    quantity: 2,
    price: 11200,
    imageUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "item-003",
    name: "Celestia Diamond Necklace",
    quantity: 1,
    price: 28500,
    imageUrl:
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=400&q=80",
  },
]

const OrderSuccessPage = () => {
  const subtotal = ORDER_ITEMS.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  const tax = Math.round(subtotal * 0.03)
  const shipping = subtotal >= 50000 ? 0 : 200
  const total = subtotal + tax + shipping

  return (
    <main className="min-h-screen bg-[#FAF7F2] px-4 py-12 text-[#2B2B2B]">
      <section className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#D4EBD9] text-[#5CB85C] shadow-sm">
          <RiCheckboxCircleFill className="h-10 w-10" aria-hidden="true" />
        </div>
        <h1 className="mt-6 font-serif text-3xl font-semibold text-[#2B2B2B]">
          Thank you for your fashion jewelry order!
        </h1>
        <p className="mt-2 text-sm text-[#6B6B6B]">
          Your fashion jewelry order has been successfully placed.
        </p>

        <div className="mt-8 w-full rounded-2xl border border-[#E8E3DC] bg-[#FFFFFF] p-6 text-left shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <RiFileList3Line className="mt-1 h-5 w-5 text-[#C6A75E]" />
              <div>
                <p className="text-xs uppercase tracking-wide text-[#9B9B9B]">
                  Order ID
                </p>
                <p className="text-sm font-semibold text-[#2B2B2B]">
                  {ORDER_DETAILS.id}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RiShoppingBag3Line className="mt-1 h-5 w-5 text-[#C6A75E]" />
              <div>
                <p className="text-xs uppercase tracking-wide text-[#9B9B9B]">
                  Order Date
                </p>
                <p className="text-sm font-semibold text-[#2B2B2B]">
                  {ORDER_DETAILS.orderDate}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RiMapPinLine className="mt-1 h-5 w-5 text-[#C6A75E]" />
              <div>
                <p className="text-xs uppercase tracking-wide text-[#9B9B9B]">
                  Delivery
                </p>
                <p className="text-sm font-semibold text-[#2B2B2B]">
                  {ORDER_DETAILS.deliveryDate}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RiFileList3Line className="mt-1 h-5 w-5 text-[#C6A75E]" />
              <div>
                <p className="text-xs uppercase tracking-wide text-[#9B9B9B]">
                  Payment Method
                </p>
                <p className="text-sm font-semibold text-[#2B2B2B]">
                  {ORDER_DETAILS.paymentMethod}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-6 rounded-xl border border-[#E8E3DC] bg-[#FDFBF8] p-4">
            <p className="text-xs uppercase tracking-wide text-[#9B9B9B]">
              Delivery Address
            </p>
            <p className="mt-1 text-sm text-[#2B2B2B]">
              {ORDER_DETAILS.address}
            </p>
          </div>
        </div>

        <div className="mt-8 w-full rounded-2xl border border-[#E8E3DC] bg-[#FFFFFF] p-6 text-left shadow-sm">
          <h2 className="font-serif text-xl font-semibold text-[#2B2B2B]">Order Summary</h2>
          <div className="mt-4 space-y-4">
            {ORDER_ITEMS.map((item) => (
              <div key={item.id} className="flex items-center gap-4">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  loading="lazy"
                  className="h-14 w-14 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#2B2B2B]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#9B9B9B]">
                    {item.quantity} × ₹{item.price.toLocaleString("en-IN")}
                  </p>
                </div>
                <p className="text-sm font-semibold text-[#2B2B2B]">
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-2 text-sm text-[#6B6B6B]">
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
            <div className="flex items-center justify-between border-t border-[#E8E3DC] pt-3 text-base">
              <span>Total</span>
              <span className="font-semibold text-[#2B2B2B]">
                ₹{total.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/shop"
            className="rounded-full bg-[#C6A75E] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#B5985D] hover:shadow-md"
          >
            Continue Shopping
          </Link>
          <Link
            to="/dashboard"
            className="rounded-full border border-[#E8E3DC] px-6 py-3 text-sm font-semibold text-[#2B2B2B] transition-all duration-300 hover:bg-[#FAF7F2] hover:border-[#C6A75E] hover:text-[#C6A75E]"
          >
            View Order Details
          </Link>
          <button
            type="button"
            onClick={() => console.log("Track order")}
            className="rounded-full border border-[#E8E3DC] px-6 py-3 text-sm font-semibold text-[#2B2B2B] transition-all duration-300 hover:border-[#C6A75E] hover:text-[#C6A75E]"
          >
            Track Order
          </button>
        </div>

        <div className="mt-8 space-y-2 text-sm text-[#6B6B6B]">
          <p>You will receive a fashion jewelry order confirmation email shortly.</p>
          <p>
            Need help? Contact us at{" "}
            <a
              href="mailto:support@luxeaura.com"
              className="font-semibold text-[#C6A75E]"
            >
              support@luxeaura.com
            </a>
          </p>
        </div>
      </section>
    </main>
  )
}

export default OrderSuccessPage

/* Usage Example:
import OrderSuccessPage from "./pages/OrderSuccessPage"

<Route path="/order-success" element={<OrderSuccessPage />} />
*/
