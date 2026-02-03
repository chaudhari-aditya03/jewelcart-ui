import { Link, useLocation } from "react-router-dom"
import { RiFacebookFill, RiInstagramLine, RiTwitterXLine } from "react-icons/ri"

// Elegant white, charcoal, and gold theme
const Footer = () => {
  const { pathname } = useLocation()
  if (pathname === "/login" || pathname === "/register") return null

  return (
    <footer className="w-full border-t border-[#D4AF37] bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 text-sm text-[#4A4A4A] sm:grid-cols-2 sm:gap-14 sm:py-20 lg:grid-cols-4 lg:gap-16 lg:py-24">
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#4A4A4A] sm:text-2xl">
            LuxeAura
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-[#6B6B6B]">
            Discover handcrafted gold, diamond, and silver jewelry curated for
            timeless elegance.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-[#4A4A4A] sm:text-base">Quick Links</h4>
          <ul className="mt-3 space-y-2">
            <li>
              <Link to="/" className="transition-all hover:text-[#D4AF37]">
                Home
              </Link>
            </li>
            <li>
              <Link to="/shop" className="transition-all hover:text-[#D4AF37]">
                Shop
              </Link>
            </li>
            <li>
              <Link to="/about" className="transition-all hover:text-[#D4AF37]">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-all hover:text-[#D4AF37]">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-[#4A4A4A] sm:text-base">Categories</h4>
          <ul className="mt-3 space-y-2">
            <li>
              <Link
                to="/shop?category=gold"
                className="transition-all hover:text-[#D4AF37]"
              >
                Gold
              </Link>
            </li>
            <li>
              <Link
                to="/shop?category=diamond"
                className="transition-all hover:text-[#D4AF37]"
              >
                Diamond
              </Link>
            </li>
            <li>
              <Link
                to="/shop?category=silver"
                className="transition-all hover:text-[#D4AF37]"
              >
                Silver
              </Link>
            </li>
            <li>
              <Link
                to="/shop?category=bridal"
                className="transition-all hover:text-[#D4AF37]"
              >
                Bridal
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-[#4A4A4A] sm:text-base">Fashion Jewelry Support</h4>
          <ul className="mt-3 space-y-2">
            <li>
              <Link to="/faq" className="transition-all hover:text-[#D4AF37]">
                FAQ
              </Link>
            </li>
            <li>
              <Link
                to="/returns"
                className="transition-all hover:text-[#D4AF37]"
              >
                Returns
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="transition-all hover:text-[#D4AF37]"
              >
                Contact
              </Link>
            </li>
          </ul>
          <div className="mt-6 flex items-center gap-4 text-xl text-[#D4AF37]">
            <a
              href="https://facebook.com"
              aria-label="Facebook"
              className="transition-all hover:opacity-70"
            >
              <RiFacebookFill />
            </a>
            <a
              href="https://instagram.com"
              aria-label="Instagram"
              className="transition-all hover:opacity-70"
            >
              <RiInstagramLine />
            </a>
            <a
              href="https://twitter.com"
              aria-label="Twitter"
              className="transition-all hover:opacity-70"
            >
              <RiTwitterXLine />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-[#E8E8E8] bg-[#F9F9F9] py-4 text-center">
        <p className="mx-auto max-w-4xl px-6 text-xs leading-relaxed text-[#6B6B6B]">
          <span className="font-semibold text-[#4A4A4A]">Fashion Jewelry Disclaimer:</span> All products are premium fashion jewelry. Avoid water and perfume for longevity.
        </p>
      </div>
      <div className="border-t border-[#E8E8E8] py-6 text-center text-xs text-[#6B6B6B]">
        © 2026 LuxeAura. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
