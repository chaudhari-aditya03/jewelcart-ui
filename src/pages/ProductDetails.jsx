import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import {
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiHeart3Fill,
  RiHeart3Line,
  RiShoppingBagLine,
  RiStarFill,
  RiStarHalfLine,
  RiAddLine,
  RiSubtractLine,
} from "react-icons/ri"
import Skeleton from "../components/Skeleton"
import LuxuryProductCard from "../components/LuxuryProductCard"
import { productsAPI } from "../api"
import { useCart } from "../context/CartContext"

const PRODUCTS = [
  {
    id: "p-001",
    name: "Aurora Gold-Plated Ring",
    category: "Rings",
    price: 899,
    originalPrice: 1099,
    discount: 18,
    metal: {
      type: "Brass with Gold Plating",
      diamondWeight: "Cubic Zirconia",
    },
    description:
      "A stunning fashion piece handcrafted with gold-plated brass and cubic zirconia stone. Lightweight and skin-friendly, designed to capture light beautifully. Perfect for weddings, parties, and daily wear.",
    rating: 4.8,
    reviewCount: 124,
    images: [
      "https://images.unsplash.com/photo-1516637090014-cb1ab0d08fc7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518544801976-3e159e50e5bb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "p-002",
    name: "Celestia CZ Stone Necklace",
    category: "Necklaces",
    price: 2499,
    originalPrice: 2999,
    discount: 17,
    metal: {
      type: "Brass with Gold Plating",
      diamondWeight: "American Diamond/CZ",
    },
    description:
      "A luminous necklace crafted for special occasions. The Celestia pendant features an American diamond-inspired center stone framed in satin-finish gold plating. Lightweight and hypoallergenic, perfect for evening occasions and parties.",
    rating: 4.7,
    reviewCount: 92,
    images: [
      "https://images.unsplash.com/photo-1519337265831-281ec6cc8514?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "p-003",
    name: "Solstice Silver-Plated Bracelet",
    category: "Bracelets",
    price: 1299,
    originalPrice: 1599,
    discount: 19,
    metal: {
      type: "Brass with Silver Plating",
      diamondWeight: "N/A",
    },
    description:
      "Minimalist silver-plated bracelet handcrafted for a contemporary, polished look. Lightweight and skin-friendly, perfect for daily wear. Avoid water and chemicals to maintain shine. Great for casual or office settings.",
    rating: 4.4,
    reviewCount: 58,
    images: [
      "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519337265831-281ec6cc8514?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "p-004",
    name: "Eclipse Drop Earrings",
    category: "Earrings",
    price: 599,
    originalPrice: 799,
    discount: 25,
    metal: {
      type: "Brass with Gold Plating",
      diamondWeight: "Cubic Zirconia",
    },
    description:
      "Graceful drop earrings adorned with shimmering cubic zirconia stones. Trendy and lightweight, crafted for any occasion. Perfect for weddings, parties, and casual outings. Easy to wear and comfortable for all day.",
    rating: 4.6,
    reviewCount: 76,
    images: [
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1516637090014-cb1ab0d08fc7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518544801976-3e159e50e5bb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "p-005",
    name: "Nocturne American Diamond Band",
    category: "Rings",
    price: 1199,
    originalPrice: 1499,
    discount: 20,
    metal: {
      type: "Brass with Gold Plating",
      diamondWeight: "American Diamond/CZ",
    },
    description:
      "An iconic band of prismatic American diamond stones set in gold-plated brass. Trendy and stylish design for bold elegance. Lightweight and skin-friendly, perfect for occasions and everyday wear. Avoid water to maintain shine.",
    rating: 4.9,
    reviewCount: 134,
    images: [
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1516637090014-cb1ab0d08fc7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518544801976-3e159e50e5bb?auto=format&fit=crop&w=1200&q=80",
    ],
  },
]

const REVIEWS = [
  {
    id: "r-01",
    name: "Ananya S.",
    rating: 5,
    date: "Reviewed on 15 Jan 2025",
    text: "Absolutely stunning craftsmanship. The sparkle is even more beautiful in person.",
  },
  {
    id: "r-02",
    name: "Ritika M.",
    rating: 4.5,
    date: "Reviewed on 03 Dec 2024",
    text: "Premium feel and packaging. Delivery was quick and secure.",
  },
  {
    id: "r-03",
    name: "Neel K.",
    rating: 4,
    date: "Reviewed on 21 Nov 2024",
    text: "Elegant design and perfect sizing. Great value for the price.",
  },
  {
    id: "r-04",
    name: "Meera P.",
    rating: 5,
    date: "Reviewed on 02 Oct 2024",
    text: "Loved the luxe finish and the detailed sparkle. Would recommend.",
  },
]

const ProductDetailsPage = () => {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [isLoading, setIsLoading] = useState(true)
  const [product, setProduct] = useState(PRODUCTS[0])
  const [error, setError] = useState("")
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [pincode, setPincode] = useState("")
  const [deliveryMessage, setDeliveryMessage] = useState("")
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [openAccordion, setOpenAccordion] = useState("craftsmanship")

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setIsLoading(true)
        setError("")
        const response = await productsAPI.getById(id)
        const data = response.data
        setProduct({
          ...data,
          images: data.image_url ? [data.image_url] : PRODUCTS[0].images,
          metal: data.metal
            ? { type: data.metal, diamondWeight: data.metal }
            : PRODUCTS[0].metal,
          originalPrice: data.original_price || null,
          discount: data.discount || null,
        })
        setSelectedImage(0)
      } catch (loadError) {
        console.error("Failed to load product:", loadError)
        setError("Failed to load product details. Please try again.")
        setProduct(PRODUCTS[0])
      } finally {
        setIsLoading(false)
      }
    }

    loadProduct()
  }, [id])

  const images = product.images?.length
    ? product.images
    : product.image_url
    ? [product.image_url]
    : []

  const handleAddToCart = async () => {
    try {
      await addToCart({
        id: product.id,
        name: product.name,
        price: Number(product.price),
        imageUrl: images[0],
        metal: product.metal?.type || product.metal,
        category: product.category,
        quantity,
      })
    } catch (cartError) {
      console.error("Failed to add to cart:", cartError)
    }
  }

  const handleThumbnailClick = (index) => setSelectedImage(index)

  const handleArrowNav = (direction) => {
    const nextIndex =
      direction === "prev"
        ? (selectedImage - 1 + images.length) % images.length
        : (selectedImage + 1) % images.length
    setSelectedImage(nextIndex)
  }

  const handleQuantityChange = (delta) => {
    setQuantity((prev) => Math.max(1, prev + delta))
  }

  const handlePincodeCheck = () => {
    if (pincode.trim().length === 6) {
      setDeliveryMessage("Delivery available in 3-5 days")
    } else {
      setDeliveryMessage("Sorry, not serviceable")
    }
  }

  const renderStars = (rating) => {
    const stars = []
    for (let index = 0; index < 5; index += 1) {
      const value = index + 1
      if (rating >= value) {
        stars.push(
          <RiStarFill key={`star-${index}`} className="h-4 w-4 text-[#D4AF37]" />
        )
      } else if (rating >= value - 0.5) {
        stars.push(
          <RiStarHalfLine
            key={`star-${index}`}
            className="h-4 w-4 text-[#D4AF37]"
          />
        )
      } else {
        stars.push(
          <RiStarFill key={`star-${index}`} className="h-4 w-4 text-[#e5e7eb]" />
        )
      }
    }
    return stars
  }

  if (isLoading) {
    return (
      <main className="bg-[#FFFFF0] text-[#2C2C2C]">
        <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
          <Skeleton className="h-4 w-56" />
        </section>
        <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <div>
            <Skeleton className="h-105 w-full md:h-130" />
            <div className="mt-4 flex gap-3">
              {Array.from({ length: 5 }).map((_, index) => (
                <Skeleton key={`thumb-${index}`} className="h-20 w-20" />
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        </section>
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
            <Skeleton className="h-8 w-48" />
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={`review-${index}`} className="h-32 w-full" />
              ))}
            </div>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="bg-[#FFFFF0] text-[#2C2C2C]">
      {/* Breadcrumb */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <nav className="text-xs uppercase tracking-[0.2em] text-[#C19A6B]">
          <Link to="/" className="transition-all duration-300 hover:text-[#8B7355]">
            Home
          </Link>
          <span className="mx-2 text-[#D4D4C8]">/</span>
          <Link to="/shop" className="transition-all duration-300 hover:text-[#8B7355]">
            Shop
          </Link>
          <span className="mx-2 text-[#D4D4C8]">/</span>
          <span>{product.category}</span>
          <span className="mx-2 text-[#D4D4C8]">/</span>
          <span className="text-[#2C2C2C]">{product.name}</span>
        </nav>
      </section>

      {/* Main Two-Column Layout */}
      <section className="mx-auto grid max-w-7xl gap-16 px-4 py-24 sm:px-6 lg:grid-cols-2">
        {/* Left Column - Sticky Gallery */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="group relative overflow-hidden rounded-3xl border border-[#E5DDD0] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
            <img
              src={images[selectedImage]}
              alt={`${product.name} preview`}
              loading="lazy"
              className="h-105 w-full object-cover transition-all duration-500 group-hover:scale-105 md:h-130"
            />
            <div className="hidden md:flex">
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => handleArrowNav("prev")}
                className="absolute left-6 top-1/2 -translate-y-1/2 rounded-full bg-white/95 border border-[#C19A6B] p-3 text-[#2C2C2C] shadow-lg transition-all duration-300 hover:bg-[#C19A6B] hover:text-white hover:scale-110"
              >
                <RiArrowLeftSLine className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => handleArrowNav("next")}
                className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full bg-white/95 border border-[#C19A6B] p-3 text-[#2C2C2C] shadow-lg transition-all duration-300 hover:bg-[#C19A6B] hover:text-white hover:scale-110"
              >
                <RiArrowRightSLine className="h-6 w-6" />
              </button>
            </div>
          </div>
          {/* Horizontal Thumbnails */}
          <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
            {images.map((image, index) => (
              <button
                key={`${product.id}-thumb-${image}`}
                type="button"
                aria-label={`Select image ${index + 1}`}
                onClick={() => handleThumbnailClick(index)}
                className={`flex-shrink-0 overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
                  selectedImage === index
                    ? "border-[#C19A6B] scale-105 shadow-[0_4px_16px_rgba(193,154,107,0.3)]"
                    : "border-[#E5DDD0] hover:border-[#C19A6B]"
                }`}
              >
                <img
                  src={image}
                  alt={`${product.name} thumbnail ${index + 1}`}
                  loading="lazy"
                  className="h-20 w-20 object-cover transition-transform duration-300 hover:scale-110"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column - Product Info */}
        <div className="space-y-10">
          {/* Product Title and Rating */}
          <div>
            <h1 className="font-serif text-4xl font-semibold leading-tight text-[#2C2C2C] md:text-5xl">
              {product.name}
            </h1>
            <div className="mt-5 flex items-center gap-3 text-sm">
              <div className="flex items-center gap-1">{renderStars(product.rating)}</div>
              <span className="font-medium text-[#C19A6B]">{product.rating.toFixed(1)}</span>
              <span className="text-[#B8B8B0]">•</span>
              <span className="text-[#6B6B6B]">{product.reviewCount} reviews</span>
            </div>
          </div>

          {/* Price */}
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-serif text-5xl font-bold text-[#C19A6B]">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            <span className="text-xl text-[#999999] line-through">
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>
            <span className="rounded-full bg-[#C19A6B] px-4 py-1.5 text-sm font-semibold text-white shadow-[0_2px_8px_rgba(193,154,107,0.2)]">
              Save {product.discount}%
            </span>
          </div>

          {/* Virtual Try-On Button */}
          <button
            type="button"
            onClick={() => console.log("Virtual Try-On activated")}
            className="w-full rounded-full border-2 border-[#C19A6B] bg-white px-6 py-4 text-sm font-semibold text-[#C19A6B] shadow-[0_2px_12px_rgba(193,154,107,0.15)] transition-all duration-300 hover:bg-[#C19A6B] hover:text-white hover:shadow-[0_4px_16px_rgba(193,154,107,0.3)] active:scale-98"
          >
            ✨ Try Virtual Try-On
          </button>

          {/* Accordions */}
          <div className="space-y-3">
            {/* Craftsmanship Story Accordion */}
            <div className="overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
              <button
                type="button"
                onClick={() => setOpenAccordion(openAccordion === "craftsmanship" ? null : "craftsmanship")}
                className="flex w-full items-center justify-between px-6 py-5 text-left transition-colors duration-300 hover:bg-[#FFFFF8]"
              >
                <span className="font-serif text-lg font-semibold text-[#2C2C2C]">
                  Craftsmanship Story
                </span>
                <RiAddLine
                  className={`h-6 w-6 text-[#C19A6B] transition-transform duration-300 ${
                    openAccordion === "craftsmanship" ? "rotate-45" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openAccordion === "craftsmanship" ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="border-t border-[#E5DDD0] px-6 py-4">
                  <p className="text-sm leading-relaxed text-[#666666]">
                    {product.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Specifications Accordion */}
            <div className="overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
              <button
                type="button"
                onClick={() => setOpenAccordion(openAccordion === "specifications" ? null : "specifications")}
                className="flex w-full items-center justify-between px-6 py-5 text-left transition-colors duration-300 hover:bg-[#FFFFF8]"
              >
                <span className="font-serif text-lg font-semibold text-[#2C2C2C]">
                  Specifications
                </span>
                <RiAddLine
                  className={`h-6 w-6 text-[#C19A6B] transition-transform duration-300 ${
                    openAccordion === "specifications" ? "rotate-45" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openAccordion === "specifications" ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="border-t border-[#E5DDD0] px-6 py-4">
                  <div className="grid grid-cols-2 gap-6 text-sm">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#999999]">Material Type</p>
                      <p className="mt-2 font-semibold text-[#2C2C2C]">{product.metal.type}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#999999]">Stone Type</p>
                      <p className="mt-2 font-semibold text-[#2C2C2C]">{product.metal.diamondWeight}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Description Accordion */}
            <div className="overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
              <button
                type="button"
                onClick={() => setOpenAccordion(openAccordion === "description" ? null : "description")}
                className="flex w-full items-center justify-between px-6 py-5 text-left transition-colors duration-300 hover:bg-[#FFFFF8]"
              >
                <span className="font-serif text-lg font-semibold text-[#2C2C2C]">
                  Product Description
                </span>
                <RiAddLine
                  className={`h-6 w-6 text-[#C19A6B] transition-transform duration-300 ${
                    openAccordion === "description" ? "rotate-45" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openAccordion === "description" ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="border-t border-[#E5DDD0] px-6 py-4">
                  <p className="text-sm leading-relaxed text-[#666666]">
                    Experience trendy style with this exquisite fashion jewelry piece. Each element is carefully crafted 
                    with quality materials to provide an elegant look. Perfect for special occasions and everyday wear.
                  </p>
                  <p className="mt-4 text-sm font-semibold text-[#2C2C2C]">Care Instructions:</p>
                  <ul className="mt-2 text-sm text-[#666666] space-y-1 list-disc list-inside">
                    <li>Avoid water, perfume, and chemicals</li>
                    <li>Lightweight and skin-friendly</li>
                    <li>Remove before shower or exercise</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Quantity and Actions */}
          <div className="space-y-5">
            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-[#6B6B6B]">Quantity:</span>
              <div className="flex items-center gap-3 rounded-full border border-[#E5DDD0] bg-white px-4 py-2 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => handleQuantityChange(-1)}
                  className="text-[#C19A6B] transition-all duration-300 hover:scale-110 active:scale-95"
                >
                  <RiSubtractLine className="h-5 w-5" />
                </button>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(event) =>
                    setQuantity(Math.max(1, Number(event.target.value || 1)))
                  }
                  className="w-12 bg-transparent text-center text-base font-bold text-[#2C2C2C] focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => handleQuantityChange(1)}
                  className="text-[#C19A6B] transition-all duration-300 hover:scale-110 active:scale-95"
                >
                  <RiAddLine className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C19A6B] px-8 py-4 text-base font-semibold text-white shadow-[0_4px_16px_rgba(193,154,107,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#A67C52] hover:shadow-[0_6px_20px_rgba(193,154,107,0.35)] active:scale-95"
              >
                <RiShoppingBagLine className="h-5 w-5" />
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() =>
                  console.log("Buy now", { productId: product.id, quantity })
                }
                className="flex-1 rounded-full border-2 border-[#C19A6B] bg-white px-8 py-4 text-base font-semibold text-[#C19A6B] shadow-[0_2px_8px_rgba(193,154,107,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#C19A6B] hover:text-white hover:shadow-[0_4px_16px_rgba(193,154,107,0.25)] active:scale-95"
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* Wishlist */}
          <button
            type="button"
            aria-label="Toggle wishlist"
            onClick={() => setIsWishlisted((prev) => !prev)}
            className="flex items-center gap-2 text-sm font-semibold text-[#6B6B6B] transition-all duration-300 hover:text-[#C19A6B]"
          >
            {isWishlisted ? (
              <RiHeart3Fill className="h-5 w-5 text-[#C19A6B]" />
            ) : (
              <RiHeart3Line className="h-5 w-5" />
            )}
            {isWishlisted ? "Saved to Wishlist" : "Add to Wishlist"}
          </button>

          {/* Delivery Checker */}
          <div className="rounded-2xl border border-[#E5DDD0] bg-white p-7 shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
            <p className="font-serif text-base font-semibold text-[#2C2C2C]">
              Check Delivery Availability
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                type="text"
                value={pincode}
                onChange={(event) => setPincode(event.target.value)}
                placeholder="Enter delivery pincode"
                aria-label="Delivery pincode"
                className="flex-1 rounded-full border border-[#E5DDD0] bg-[#FFFFF0] px-5 py-3 text-sm text-[#2C2C2C] placeholder:text-[#999999] transition-all duration-300 focus:border-[#C19A6B] focus:outline-none focus:ring-2 focus:ring-[#C19A6B]/20"
              />
              <button
                type="button"
                onClick={handlePincodeCheck}
                className="rounded-full border-2 border-[#C19A6B] bg-white px-6 py-3 text-sm font-semibold text-[#C19A6B] shadow-[0_2px_8px_rgba(193,154,107,0.15)] transition-all duration-300 hover:bg-[#C19A6B] hover:text-white hover:shadow-[0_4px_16px_rgba(193,154,107,0.25)]"
              >
                Check
              </button>
            </div>
            {deliveryMessage && (
              <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#C19A6B]">
                <span className="inline-block h-2 w-2 rounded-full bg-[#C19A6B]" />
                {deliveryMessage}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-6 mb-16">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#2C2C2C]">Customer Reviews</h2>
              <div className="mt-4 flex items-center gap-3 text-sm">
                <div className="flex items-center gap-1">
                  {renderStars(product.rating)}
                </div>
                <span className="text-lg font-semibold text-[#C19A6B]">
                  {product.rating.toFixed(1)} / 5
                </span>
                <span className="text-[#B8B8B0]">•</span>
                <span className="text-[#6B6B6B]">
                  Based on {product.reviewCount} reviews
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => console.log("Write a review")}
              className="rounded-full border-2 border-[#C19A6B] px-6 py-3 text-sm font-semibold text-[#C19A6B] shadow-[0_2px_8px_rgba(193,154,107,0.15)] transition-all duration-300 hover:bg-[#C19A6B] hover:text-white hover:shadow-[0_4px_16px_rgba(193,154,107,0.25)]"
            >
              Write a Review
            </button>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {REVIEWS.map((review) => (
              <article
                key={review.id}
                className="rounded-2xl border border-[#E5DDD0] bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.05)] transition-all duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-serif text-base font-semibold text-[#2C2C2C]">
                      {review.name}
                    </p>
                    <p className="mt-1 text-xs text-[#999999]">{review.date}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#666666]">{review.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products Carousel */}
      <section className="bg-[#FFFFF0]">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <div className="mb-16">
            <h2 className="font-serif text-3xl font-semibold text-[#2C2C2C]">You May Also Like</h2>
            <p className="mt-2 text-sm text-[#6B6B6B]">
              Explore more exquisite pieces from our collection
            </p>
          </div>
          
          {/* Horizontal Scroll with Asymmetrical Cards */}
          <div className="overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
            <div className="flex gap-8" style={{ width: 'max-content' }}>
              {PRODUCTS.filter((p) => p.id !== product.id)
                .slice(0, 4)
                .map((relatedProduct, index) => {
                  // Varying heights for asymmetry
                  const sizes = ["medium", "large", "xlarge", "medium"]
                  const size = sizes[index % sizes.length]
                  
                  return (
                    <div
                      key={relatedProduct.id}
                      className="w-72 flex-shrink-0 snap-start"
                    >
                      <LuxuryProductCard
                        product={{
                          ...relatedProduct,
                          image: relatedProduct.images[0],
                        }}
                        size={size}
                      />
                    </div>
                  )
                })}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default ProductDetailsPage

/* Usage Example:
import ProductDetailsPage from "./pages/ProductDetailsPage"

<Route path="/product/:id" element={<ProductDetailsPage />} />
*/
