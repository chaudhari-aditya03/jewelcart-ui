import { Link } from "react-router-dom"
import { RiShoppingBagLine, RiEyeLine } from "react-icons/ri"
import { useState } from "react"
import { useCart } from "../context/CartContext"

/**
 * Luxury Product Card Component
 * Features: Subtle hover zoom (1.05x), elegant gold accents, minimal text, soft shadows
 * Elegant ivory, white, charcoal and gold theme
 */
const LuxuryProductCard = ({ product, className = "", size = "medium" }) => {
  const [isHovered, setIsHovered] = useState(false)
  const { addToCart } = useCart()

  const sizeClasses = {
    small: "h-64",
    medium: "h-72 sm:h-80",
    large: "h-80 sm:h-96",
    xlarge: "h-96 sm:h-[32rem]",
  }

  // Determine sparkle color based on product category/metal
  const getSparkleColor = () => {
    const category = product.category?.toLowerCase() || product.metal?.toLowerCase() || ""
    if (category.includes("diamond") || category.includes("bridal")) {
      return "from-white/20" // Diamond sparkle
    } else if (category.includes("gold")) {
      return "from-[#C6A75E]/15" // Gold sparkle
    } else if (category.includes("silver")) {
      return "from-[#D4D4D4]/20" // Silver sparkle
    }
    return "from-[#C6A75E]/15" // Gold sparkle for others
  }

  const imageSrc = product.image || product.imageUrl || product.image_url

  const handleAddToCart = async (event) => {
    event.preventDefault()
    event.stopPropagation()
    try {
      await addToCart({
        ...product,
        imageUrl: imageSrc,
        quantity: 1,
      })
    } catch (error) {
      console.error("Failed to add to cart:", error)
    }
  }

  return (
    <article
      className={`group relative overflow-hidden rounded-lg bg-white shadow-[0_2px_8px_rgba(0,0,0,0.05)] ring-1 ring-[#E8E4DC] transition-all duration-500 ease-out hover:shadow-[0_8px_16px_rgba(0,0,0,0.1)] ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image */}
      <Link to={`/product/${product.id}`} className="block">
        <div className={`relative overflow-hidden ${sizeClasses[size]}`}>
          <img
            src={imageSrc}
            alt={product.name}
            className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
          
          {/* Subtle Sparkle Overlay on Hover */}
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <div className={`absolute inset-0 bg-gradient-radial ${getSparkleColor()} via-transparent to-transparent`} />
          </div>

          {/* Discount Badge - Gold background */}
          {product.discount && (
            <div className="absolute right-3 top-3 rounded-full bg-[#C6A75E] px-3 py-1 text-xs font-semibold text-white shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
              {product.discount}% OFF
            </div>
          )}
        </div>

        {/* Product Info - Hidden initially, reveal on hover */}
        <div
          className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B2B2B]/95 via-[#2B2B2B]/75 to-transparent p-4 transition-all duration-500 sm:p-6 ${
            isHovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
          }`}
        >
          <h3 className="font-serif text-base font-semibold text-white sm:text-lg">
            {product.name}
          </h3>
          {product.description && (
            <p className="mt-1 text-xs text-neutral-200 line-clamp-2 sm:text-sm">
              {product.description}
            </p>
          )}
          <div className="mt-2 flex items-center justify-between sm:mt-3">
            <p className="text-lg font-semibold text-[#C6A75E] sm:text-xl">
              ₹{product.price.toLocaleString()}
            </p>
            <div className="flex gap-2">
              <button
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-all duration-300 hover:bg-[#C6A75E] hover:text-white sm:h-10 sm:w-10"
                aria-label="Quick view"
              >
                <RiEyeLine className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
              <button
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-all duration-300 hover:bg-[#C6A75E] hover:text-white sm:h-10 sm:w-10"
                aria-label="Add to cart"
                onClick={handleAddToCart}
              >
                <RiShoppingBagLine className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
          </div>
        </div>
      </Link>

      {/* Static Info (shown when not hovering) - Minimal text */}
      <div
        className={`p-4 transition-opacity duration-500 sm:p-4 ${
          isHovered ? "opacity-0" : "opacity-100"
        }`}
      >
        <h3 className="font-serif text-sm font-semibold text-[#2B2B2B] line-clamp-1 sm:text-base">
          {product.name}
        </h3>
        <p className="mt-2 text-base font-semibold text-[#C6A75E] sm:text-lg">
          ₹{product.price.toLocaleString()}
        </p>
      </div>
    </article>
  )
}

export default LuxuryProductCard;
