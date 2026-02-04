// Elegant luxury white/gold theme
import { useEffect, useRef, useState } from "react"
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom"
import {
  RiCloseLine,
  RiMenu3Line,
  RiSearchLine,
  RiShoppingBagLine,
  RiUser3Line,
} from "react-icons/ri"
import { useAuth } from "../context/AuthContext"
import { useCart } from "../context/CartContext"

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Gold", to: "/shop?category=gold" },
  { label: "Diamond", to: "/shop?category=diamond" },
  { label: "Silver", to: "/shop?category=silver" },
]

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [isScrolled, setIsScrolled] = useState(false)
  const dropdownRef = useRef(null)
  const { isAuthenticated, user, logout } = useAuth()
  const { cartCount } = useCart()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const hideSearch = ["/login", "/register", "/checkout"].includes(pathname)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleMobileToggle = () => {
    setIsMobileOpen((prev) => !prev)
    setIsProfileOpen(false)
  }

  const handleLinkClick = () => {
    setIsMobileOpen(false)
  }

  return (
    <header className={`sticky top-0 z-50 w-full border-b transition-all duration-400 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md border-[#E8E3DB] shadow-md' 
        : 'bg-white/0 backdrop-blur-sm border-[#E8E3DB]/20'
    }`}>
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <Link
          to="/"
          className="transition-all duration-400"
          aria-label="LuxeAura home"
        >
          <span className="font-serif text-3xl font-bold text-[#2B2B2B] hover:text-[#C6A75E] sm:text-4xl">LuxeAura</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex md:ml-10">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `relative text-sm font-medium uppercase tracking-wide transition-all duration-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A75E]/50 after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-[#C6A75E] after:transition-transform after:duration-400 hover:text-[#C6A75E] hover:after:scale-x-100 ${
                  isActive
                    ? "text-[#C6A75E] after:scale-x-100"
                    : "text-[#2B2B2B]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {!hideSearch && (
          <div className="hidden flex-1 items-center justify-center px-6 md:flex">
            <div className="relative w-full max-w-md">
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search rings, necklaces, earrings..."
                aria-label="Search jewelry"
                className="w-full rounded-full border border-[#E8E3DB] bg-white py-2 pl-4 pr-10 text-sm text-[#2B2B2B] placeholder:text-[#A0A0A0] shadow-sm transition-all duration-400 focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/30"
              />
              <button
                type="button"
                aria-label="Search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-[#2B2B2B] transition-all duration-400 hover:text-[#C6A75E]"
              >
                <RiSearchLine className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Link
              to="/cart"
              aria-label="View cart"
              className="relative flex items-center justify-center rounded-full border border-[#E8E3DB] p-2 text-[#2B2B2B] shadow-sm transition-all duration-400 hover:border-[#C6A75E] hover:text-[#C6A75E]"
            >
              <RiShoppingBagLine className="h-5 w-5" />
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#C6A75E] text-[10px] font-semibold text-white shadow-md">
                {cartCount}
              </span>
            </Link>
          </div>

          <div className="relative" ref={dropdownRef}>
            {!isAuthenticated ? (
              <Link
                to="/login"
                className="rounded-full border border-[#C6A75E] bg-white px-4 py-2 text-sm font-semibold text-[#C6A75E] shadow-sm transition-all duration-400 hover:border-[#C6A75E] hover:bg-[#C6A75E] hover:text-white"
              >
                Login
              </Link>
            ) : (
              <>
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={isProfileOpen}
                  aria-label="Account menu"
                  onClick={() => setIsProfileOpen((prev) => !prev)}
                  className="flex items-center justify-center rounded-full border border-[#E8E3DB] bg-white px-3 py-2 text-sm font-semibold text-[#2B2B2B] shadow-sm transition-all duration-400 hover:border-[#C6A75E] hover:text-[#C6A75E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A75E]/50"
                >
                  <span className="mr-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#C6A75E] text-xs font-semibold text-white">
                    {user?.name
                      ?.split(" ")
                      .map((part) => part[0])
                      .join("") || "LA"}
                  </span>
                  <RiUser3Line className="h-5 w-5" />
                </button>

                {isProfileOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-3 w-48 rounded-lg border border-[#E8E3DB] bg-white py-2 text-sm shadow-lg"
                  >
                    {user?.role === 'admin' ? (
                      <Link
                        to="/admin"
                        role="menuitem"
                        className="block px-4 py-2 text-[#2B2B2B] transition-all duration-400 hover:bg-[#F5F5F5] hover:text-[#C6A75E]"
                      >
                        Admin Dashboard
                      </Link>
                    ) : (
                      <Link
                        to="/dashboard"
                        role="menuitem"
                        className="block px-4 py-2 text-[#2B2B2B] transition-all duration-400 hover:bg-[#F5F5F5] hover:text-[#C6A75E]"
                      >
                        Dashboard
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        logout()
                        navigate("/")
                      }}
                      className="block w-full px-4 py-2 text-left text-[#2B2B2B] transition-all duration-400 hover:bg-[#F5F5F5] hover:text-[#C6A75E]"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          <button
            type="button"
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
            onClick={handleMobileToggle}
            className="flex items-center justify-center rounded-full border border-[#E8E3DB] p-2 text-[#2B2B2B] shadow-sm transition-all duration-400 hover:border-[#C6A75E] hover:text-[#C6A75E] md:hidden"
          >
            {isMobileOpen ? (
              <RiCloseLine className="h-5 w-5" />
            ) : (
              <RiMenu3Line className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {isMobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden" aria-hidden="true">
          <div className="fixed inset-y-0 right-0 w-full max-w-sm animate-slide-in-right bg-[#000000]/95 backdrop-blur-xl p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-serif text-xl text-[#E5E5E5]">LuxeAura</span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={handleMobileToggle}
                className="rounded-full border border-[rgba(212,175,55,0.2)] p-2 text-[#A0A0A0] transition-all duration-300 hover:border-[#8B0000] hover:text-[#DC143C]"
              >
                <RiCloseLine className="h-5 w-5" />
              </button>
            </div>

            {!hideSearch && (
              <div className="relative mb-6">
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search rings, necklaces, earrings..."
                  aria-label="Search jewelry"
                  className="w-full rounded-full border border-[rgba(212,175,55,0.2)] bg-[#1A1A1A] py-2 pl-4 pr-10 text-sm text-[#E5E5E5] placeholder:text-[#707070] shadow-sm transition-all duration-300 focus:border-[#8B0000] focus:outline-none focus:ring-2 focus:ring-[#8B0000]/50"
                />
                <button
                  type="button"
                  aria-label="Search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-[#A0A0A0] transition-all duration-300 hover:text-[#D4AF37]"
                >
                  <RiSearchLine className="h-4 w-4" />
                </button>
              </div>
            )}

            <div className="flex flex-col gap-4 text-sm uppercase tracking-wide text-[#A0A0A0]">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  onClick={handleLinkClick}
                  className={({ isActive }) =>
                    `transition-all duration-300 ${
                      isActive ? "text-[#DC143C]" : "hover:text-[#DC143C]"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-4">
              <Link
                to="/cart"
                aria-label="View cart"
                className="relative flex items-center justify-center rounded-full border border-[rgba(212,175,55,0.2)] p-3 text-[#A0A0A0] transition-all duration-300 hover:border-[#8B0000] hover:text-[#DC143C]"
                onClick={handleLinkClick}
              >
                <RiShoppingBagLine className="h-5 w-5" />
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-[#8B0000] to-[#DC143C] text-[10px] font-semibold text-white shadow-[0_0_15px_rgba(139,0,0,0.6)]">
                  {cartCount}
                </span>
              </Link>
              {!isAuthenticated ? (
                <Link
                  to="/login"
                  aria-label="Login"
                  className="flex items-center gap-2 text-sm text-[#A0A0A0] transition-all duration-300 hover:text-[#DC143C]"
                  onClick={handleLinkClick}
                >
                  <RiUser3Line className="h-5 w-5" />
                  Login
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    logout()
                    handleLinkClick()
                    navigate("/")
                  }}
                  className="flex items-center gap-2 text-sm text-[#A0A0A0] transition-all duration-300 hover:text-[#DC143C]"
                >
                  <RiUser3Line className="h-5 w-5" />
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
