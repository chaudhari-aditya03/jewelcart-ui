import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { RiAppleLine, RiGoogleLine } from "react-icons/ri"
import { useAuth } from "../context/AuthContext"

const Login = () => {
  const [formValues, setFormValues] = useState({ email: "", password: "" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormValues((prev) => ({ ...prev, [name]: value }))
    setError("") // Clear error when user types
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    
    if (!formValues.email || !formValues.password) {
      setError("Please enter both email and password.")
      return
    }

    setError("")
    setLoading(true)

    try {
      const result = await login(formValues.email, formValues.password)
      
      if (result.success) {
        // Redirect based on user role
        if (result.user.role === 'admin') {
          navigate("/admin")
        } else {
          navigate("/")
        }
      } else {
        setError(result.message || "Login failed. Please try again.")
      }
    } catch (err) {
      setError("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#FFFFF5] px-4 py-12 text-[#2A2A2A]">
      <div className="mx-auto flex w-full max-w-md flex-col items-center">
        <Link to="/" className="font-serif text-3xl text-[#2A2A2A]">
          LuxeAura
        </Link>

        <section className="mt-8 w-full rounded-2xl border border-neutral-200 bg-white p-6 shadow-md">
          <h1 className="font-serif text-2xl font-semibold">Sign In</h1>
          <p className="mt-2 text-sm text-[#4A4A4A]">
            Welcome back to Fashion Jewelry Store. Please enter your details.
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="text-xs font-semibold uppercase tracking-wide text-neutral-600"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formValues.email}
                onChange={handleChange}
                placeholder="Enter your email"
                disabled={loading}
                className="mt-2 w-full rounded-full border border-neutral-200 px-4 py-2 text-sm transition-all duration-300 focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 disabled:opacity-50"
                aria-required="true"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="text-xs font-semibold uppercase tracking-wide text-neutral-600"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={formValues.password}
                onChange={handleChange}
                placeholder="Enter your password"
                disabled={loading}
                className="mt-2 w-full rounded-full border border-neutral-200 px-4 py-2 text-sm transition-all duration-300 focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 disabled:opacity-50"
                aria-required="true"
              />
              <button
                type="button"
                className="mt-3 text-xs font-semibold text-[#D4AF37] transition-all duration-300 hover:text-[#C9A227]"
                onClick={() => console.log("Forgot password")}
              >
                Forgot Password?
              </button>
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-[#2A2A2A] transition-all duration-300 hover:bg-[#C9A227] hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-neutral-200" />
            <span className="text-xs text-neutral-400">New to LuxeAura?</span>
            <div className="h-px flex-1 bg-neutral-200" />
          </div>

          <Link
            to="/register"
            className="mt-4 flex w-full items-center justify-center rounded-full border border-[#D4AF37] px-4 py-2 text-sm font-semibold text-[#D4AF37] transition-all duration-300 hover:bg-[#D4AF37] hover:text-[#2A2A2A]"
          >
            Create your account
          </Link>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-[#2A2A2A] transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#FFFDF8]"
            >
              <RiGoogleLine className="h-4 w-4" />
              Continue with Google
            </button>
            <button
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-[#2A2A2A] transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#FFFDF8]"
            >
              <RiAppleLine className="h-4 w-4" />
              Continue with Apple
            </button>
          </div>
        </section>

        <footer className="mt-6 text-center text-xs text-[#6A6A6A]">
          <Link to="#" className="transition-all duration-300 hover:text-[#D4AF37]">
            Conditions of Use
          </Link>
          <span className="mx-2">|</span>
          <Link to="#" className="transition-all duration-300 hover:text-[#D4AF37]">
            Privacy Notice
          </Link>
        </footer>
      </div>
    </main>
  )
}

export default Login
