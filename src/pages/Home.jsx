import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  RiShieldCheckLine,
  RiTruckLine,
  RiArrowRightLine,
  RiExchangeLine,
  RiStarLine,
} from "react-icons/ri"
import LuxuryProductCard from "../components/LuxuryProductCard"
import ScrollReveal from "../components/ScrollReveal"
import Skeleton from "../components/Skeleton"
import { productsAPI } from "../api"

const CATEGORY_CARDS = [
  {
    title: "Gold",
    href: "/shop?category=gold",
    description: "Trendy Gold-Plated Designs",
    image:
      "https://images.unsplash.com/photo-1516637090014-cb1ab0d08fc7?auto=format&fit=crop&w=1200&q=80",
    size: "large", // Hero card
  },
  {
    title: "Diamond",
    href: "/shop?category=diamond",
    description: "Stunning CZ & American Diamond",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
    size: "medium",
  },
  {
    title: "Silver",
    href: "/shop?category=silver",
    description: "Stylish Silver-Plated Pieces",
    image:
      "https://images.unsplash.com/photo-1518544801976-3e159e50e5bb?auto=format&fit=crop&w=1200&q=80",
    size: "medium",
  },
  {
    title: "Bridal",
    href: "/shop?category=bridal",
    description: "Bridal & Occasion Wear",
    image:
      "https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&w=1200&q=80",
    size: "small",
  },
]

const FEATURED_PRODUCTS = [
  {
    id: "prd-001",
    name: "Aurora Gold-Plated Ring",
    description: "Premium gold-plated design with cubic zirconia stones",
    price: 899,
    discount: 20,
    image:
      "https://images.unsplash.com/photo-1519337265831-281ec6cc8514?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "prd-002",
    name: "Celestia CZ Stone Necklace",
    description: "American diamond-inspired center stone, perfect for special occasions",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "prd-003",
    name: "Solstice Silver-Plated Bracelet",
    description: "Lightweight and skin-friendly silver-plated design, great for daily wear",
    price: 1299,
    discount: 15,
    image:
      "https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "prd-004",
    name: "Eclipse Drop Earrings",
    description: "Trendy gold-plated earrings, perfect for everyday elegance",
    price: 599,
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "prd-005",
    name: "Opaline Charm Bracelet",
    description: "Lightweight gold-plated charm bracelet for casual or occasion wear",
    price: 1199,
    discount: 10,
    image:
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "prd-006",
    name: "Serene Pearl Necklace",
    description: "Beautiful faux pearl necklace with silver-plated chain, perfect for parties",
    price: 1899,
    image:
      "https://images.unsplash.com/photo-1518544801976-3e159e50e5bb?auto=format&fit=crop&w=1200&q=80",
  },
]

const TRUST_BADGES = [
  {
    id: "badge-1",
    label: "Premium Quality Fashion Jewelry",
    icon: RiShieldCheckLine,
  },
  {
    id: "badge-2",
    label: "Free Shipping on All Orders",
    icon: RiTruckLine,
  },
  {
    id: "badge-3",
    label: "Easy Returns & Exchanges",
    icon: RiExchangeLine,
  },
  {
    id: "badge-4",
    label: "Quality Guarantee",
    icon: RiStarLine,
  },
]

const HomePage = ({
  promoText = "Festive Sale: Up to 60% Off on Trending Jewelry",
}) => {
  const [isLoading, setIsLoading] = useState(true)
  const [featuredProducts, setFeaturedProducts] = useState(FEATURED_PRODUCTS)

  useEffect(() => {
    const loadFeaturedProducts = async () => {
      try {
        setIsLoading(true)
        const response = await productsAPI.getFeatured()
        const mapped = response.data.map((item) => ({
          ...item,
          image: item.image_url,
          price: Number(item.price),
        }))
        setFeaturedProducts(mapped)
      } catch (error) {
        console.error("Failed to load featured products:", error)
        setFeaturedProducts(FEATURED_PRODUCTS)
      } finally {
        setIsLoading(false)
      }
    }

    loadFeaturedProducts()
  }, [])

  return (
    <main className="bg-[#FAF7F2] text-[#2B2B2B]">
      {/* Hero Section - Magazine-style with calm elegance */}
      {/* Responsive breakpoints: mobile < 640px, tablet 640-1024px, desktop > 1024px */}
      <section className="relative isolate overflow-hidden min-h-screen flex items-center">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80"
          alt="Model wearing luxe jewelry"
          loading="lazy"
          className="h-full w-full object-cover absolute inset-0"
        />
        {/* Soft ivory overlay */}
        <div className="absolute inset-0 bg-[#FAF7F2]/30" aria-hidden="true" />
        <div className="relative w-full mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:py-32">
          <div className="max-w-2xl">
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#C6A75E] font-normal">
              Stylish & Trendy
            </p>
            {/* Responsive text sizes - calm and elegant */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.1] text-[#2B2B2B]">
              Elegant Fashion Jewelry for Every Occasion
            </h1>
            <p className="mt-8 text-base md:text-lg text-[#4A4A4A] font-light leading-relaxed">
              Discover stylish and trendy gold-plated, silver-plated, and cubic zirconia jewelry. Affordable luxury for the modern you.
            </p>
            {/* Subtle CTA */}
            <div className="mt-12">
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#C6A75E] border-b border-[#C6A75E] pb-1 transition-all duration-300 hover:text-[#A88C3A] hover:border-[#A88C3A]"
              >
                Explore Collection
                <RiArrowRightLine className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Collections - Magazine-style sections with breathing space */}
      {/* Responsive breakpoints: mobile < 640px, tablet 640-1024px, desktop > 1024px */}
      <ScrollReveal>
        <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:py-32">
          <div className="flex items-center justify-between gap-4 mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2B2B2B]">Curated Collections</h2>
            <Link
              to="/shop"
              className="hidden items-center gap-2 text-sm font-medium text-[#C6A75E] transition-all duration-300 hover:text-[#A88C3A] sm:flex"
            >
              View all
              <RiArrowRightLine className="h-4 w-4" />
            </Link>
          </div>
          {/* Responsive grid with massive breathing space */}
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
            {isLoading
              ? Array.from({ length: 4 }).map((_, index) => (
                  <Skeleton key={`cat-skel-${index}`} className="h-56 w-full" />
                ))
              : CATEGORY_CARDS.map((card, index) => (
                  <Link
                    key={card.title}
                    to={card.href}
                    className={`group relative overflow-hidden bg-white border border-[#E8E3DB] shadow-sm transition-all duration-300 hover:shadow-md ${
                      index === 0
                        ? "sm:col-span-2 lg:col-span-1 lg:row-span-2 h-[500px]"
                        : "h-[320px]"
                    }`}
                  >
                    <div className="h-full w-full overflow-hidden">
                      <img
                        src={card.image}
                        alt={`${card.title} jewelry`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                    {/* Subtle overlay on hover */}
                    <div className="absolute inset-0 bg-[#FAF7F2]/0 transition-all duration-300 group-hover:bg-[#FAF7F2]/10" />
                    <div className="absolute inset-0 flex flex-col justify-end p-8">
                      <span className="font-serif text-2xl md:text-3xl text-[#2B2B2B] mb-2 font-normal">
                        {card.title}
                      </span>
                      <p className="text-sm text-[#4A4A4A] font-light">
                        {card.description}
                      </p>
                    </div>
                  </Link>
                ))}
          </div>
        </section>
      </ScrollReveal>
      
      {/* Featured Products - Clean white cards with breathing space */}
      {/* Responsive breakpoints: mobile < 640px, tablet 640-1024px, desktop > 1024px */}
      <ScrollReveal>
        <section className="bg-[#FAF7F2]">
          <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:py-32">
            <div className="flex items-center justify-between gap-4 mb-16">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2B2B2B]">Bridal Collection</h2>
              <Link
                to="/shop"
                className="text-sm font-medium text-[#C6A75E] transition-all duration-300 hover:text-[#A88C3A]"
              >
                View All
              </Link>
            </div>
            {/* Responsive grid with enhanced gaps */}
            <div className="grid gap-8 lg:gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {isLoading
                ? Array.from({ length: 6 }).map((_, index) => (
                    <div
                      key={`feat-skel-${index}`}
                      className="bg-white border border-[#E8E3DB] shadow-sm"
                    >
                      <Skeleton className="h-80 w-full" />
                      <div className="p-6">
                        <Skeleton className="mt-4 h-4 w-3/4" />
                        <Skeleton className="mt-2 h-3 w-2/3" />
                        <Skeleton className="mt-4 h-10 w-full" />
                      </div>
                    </div>
                  ))
                : featuredProducts.map((product) => (
                    <LuxuryProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Promotional Banner - Soft gold accent on ivory */}
      <ScrollReveal>
        <section className="relative overflow-hidden bg-white border-y border-[#E8E3DB]">
          <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-6 py-16 sm:py-24 lg:py-32 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.3em] text-[#C6A75E] font-normal">
                Limited Offer
              </p>
              <h3 className="mt-6 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2B2B2B] leading-tight">
                {promoText}
              </h3>
              <p className="mt-6 text-base text-[#4A4A4A] font-light leading-relaxed">
                Celebrate in style with curated CZ and American diamond fashion pieces for the season.
              </p>
            </div>
            <Link
              to="/sale"
              className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium text-[#C6A75E] border border-[#C6A75E] transition-all duration-300 hover:bg-[#C6A75E] hover:text-white hover:shadow-md"
            >
              Shop the Sale
              <RiArrowRightLine className="h-5 w-5" />
            </Link>
          </div>
        </section>
      </ScrollReveal>

      {/* Trust Badges - Clean and minimal */}
      {/* Responsive breakpoints: mobile < 640px, tablet 640-1024px, desktop > 1024px */}
      <ScrollReveal>
        <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:py-32">
          {/* Responsive grid with enhanced gaps */}
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_BADGES.map((badge) => {
              const Icon = badge.icon
              return (
                <div
                  key={badge.id}
                  className="flex flex-col items-center gap-4 text-center p-6 bg-white border border-[#E8E3DB] shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1"
                >
                  {/* Soft gold icon backgrounds */}
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C6A75E]/10 text-[#C6A75E]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="text-sm font-normal text-[#2B2B2B]">
                    {badge.label}
                  </p>
                </div>
              )
            })}
          </div>
        </section>
      </ScrollReveal>

      {/* Disclaimer Section */}
      <section className="bg-[#F5F1E8] border-t border-[#E8E3DB]">
        <div className="mx-auto max-w-7xl px-6 py-8 text-center">
          <p className="text-xs sm:text-sm text-[#6B6B6B] font-light leading-relaxed">
            All products are premium fashion jewelry made with gold-plated, silver-plated, and cubic zirconia stones.
          </p>
        </div>
      </section>
    </main>
  )
}

export default HomePage

/* Usage Example:
import HomePage from "./pages/HomePage"

const App = () => {
  return <HomePage promoText="Festive Sale: Up to 60% Off on Trending Jewelry" />
}
*/
