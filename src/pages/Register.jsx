import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const Register = () => {
  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [errors, setErrors] = useState({})
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormValues((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const nextErrors = {}
    if (!formValues.name) nextErrors.name = "Full name is required."
    if (!formValues.email) nextErrors.email = "Email is required."
    if (!formValues.password) {
      nextErrors.password = "Password is required."
    } else if (formValues.password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters."
    }
    if (!formValues.confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your password."
    } else if (formValues.confirmPassword !== formValues.password) {
      nextErrors.confirmPassword = "Passwords do not match."
    }
    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0 && acceptedTerms) {
      login(formValues.email, formValues.name)
      navigate("/")
    }
  }

  return (
    <main className="min-h-screen bg-[#FFFFF5] px-4 py-12 text-[#2A2A2A]">
      <div className="mx-auto flex w-full max-w-md flex-col items-center">
        <Link to="/" className="font-serif text-3xl text-[#2A2A2A]">
          LuxeAura
        </Link>

        <section className="mt-8 w-full rounded-2xl border border-neutral-200 bg-white p-6 shadow-md">
          <h1 className="font-serif text-2xl font-semibold">Create Account</h1>
          <p className="mt-2 text-sm text-[#4A4A4A]">
            Join Fashion Jewelry Store for exclusive fashion jewelry collections.
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="name"
                className="text-xs font-semibold uppercase tracking-wide text-neutral-600"
              >
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formValues.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="mt-2 w-full rounded-full border border-neutral-200 px-4 py-2 text-sm transition-all duration-300 focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500">{errors.name}</p>
              )}
            </div>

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
                className="mt-2 w-full rounded-full border border-neutral-200 px-4 py-2 text-sm transition-all duration-300 focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
              )}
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
                placeholder="Create a password"
                className="mt-2 w-full rounded-full border border-neutral-200 px-4 py-2 text-sm transition-all duration-300 focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
              />
              {errors.password && (
                <p className="mt-1 text-xs text-red-500">{errors.password}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="text-xs font-semibold uppercase tracking-wide text-neutral-600"
              >
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formValues.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter password"
                className="mt-2 w-full rounded-full border border-neutral-200 px-4 py-2 text-sm transition-all duration-300 focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <label className="flex items-start gap-3 text-xs text-[#2A2A2A]">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(event) => setAcceptedTerms(event.target.checked)}
                className="mt-1 h-4 w-4 rounded border-neutral-300 text-[#D4AF37] focus:ring-[#D4AF37]"
              />
              <span>
                I agree to the{" "}
                <Link to="#" className="text-[#D4AF37]">
                  Terms & Conditions
                </Link>{" "}
                and{" "}
                <Link to="#" className="text-[#D4AF37]">
                  Privacy Policy
                </Link>
              </span>
            </label>

            <button
              type="submit"
              disabled={!acceptedTerms}
              className="w-full rounded-full bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-[#2A2A2A] transition-all duration-300 hover:bg-[#C9A227] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
            >
              Create Account
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-[#6A6A6A]">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-[#D4AF37]">
              Sign In
            </Link>
          </p>
        </section>
      </div>
    </main>
  )
}

export default Register
