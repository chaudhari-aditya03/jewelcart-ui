// Elegant luxury theme with ivory, white, charcoal and gold accents
// Responsive breakpoints: mobile < 640px, tablet 640-1024px, desktop > 1024px

import { useEffect, useMemo, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import {
  RiCloseLine,
  RiFilter3Line,
  RiStarFill,
  RiStarHalfLine,
} from "react-icons/ri"
import Skeleton from "../components/Skeleton"
import LuxuryProductCard from "../components/LuxuryProductCard"
import ScrollReveal from "../components/ScrollReveal"
import { productsAPI } from "../api"

const PRODUCTS = [
  {
    id: "p-001",
    name: "Aurora Gold-Plated Ring",
    price: 899,
    metal: "Gold-Plated",
    category: "Rings",
    rating: 4.7,
    imageUrl:
      "https://images.unsplash.com/photo-1516637090014-cb1ab0d08fc7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p-002",
    name: "Celestia CZ Stone Necklace",
    price: 2499,
    metal: "American Diamond / CZ",
    category: "Necklaces",
    rating: 4.9,
    imageUrl:
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p-003",
    name: "Solstice Silver-Plated Bracelet",
    price: 1299,
    metal: "Silver-Plated",
    category: "Bracelets",
    rating: 4.4,
    imageUrl:
      "https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p-004",
    name: "Eclipse Drop Earrings",
    price: 599,
    metal: "Gold-Plated",
    category: "Earrings",
    rating: 4.6,
    imageUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p-005",
    name: "Nocturne American Diamond Band",
    price: 1199,
    metal: "American Diamond / CZ",
    category: "Rings",
    rating: 5,
    imageUrl:
      "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p-006",
    name: "Opaline Charm Bracelet",
    price: 1199,
    metal: "Gold-Plated",
    category: "Bracelets",
    rating: 4.3,
    imageUrl:
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p-007",
    name: "Serene Pearl Necklace",
    price: 1899,
    metal: "Silver-Plated",
    category: "Necklaces",
    rating: 4.5,
    imageUrl:
      "https://images.unsplash.com/photo-1518544801976-3e159e50e5bb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p-008",
    name: "Radiance Gold-Plated Hoops",
    price: 499,
    metal: "Gold-Plated",
    category: "Earrings",
    rating: 4.2,
    imageUrl:
      "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p-009",
    name: "Luna CZ Pendant",
    price: 1999,
    metal: "American Diamond / CZ",
    category: "Pendants",
    rating: 4.8,
    imageUrl:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p-010",
    name: "Iris Silver-Plated Studs",
    price: 399,
    metal: "Silver-Plated",
    category: "Earrings",
    rating: 4.1,
    imageUrl:
      "https://images.unsplash.com/photo-1519337265831-281ec6cc8514?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p-011",
    name: "Bridal Halo Ring",
    price: 2999,
    metal: "American Diamond / CZ",
    category: "Rings",
    rating: 4.9,
    imageUrl:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p-012",
    name: "Muse Gold-Plated Pendant",
    price: 899,
    metal: "Gold-Plated",
    category: "Pendants",
    rating: 4.6,
    imageUrl:
      "https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p-013",
    name: "Opal Silver-Plated Ring",
    price: 599,
    metal: "Silver-Plated",
    category: "Rings",
    rating: 4.3,
    imageUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p-014",
    name: "Nova CZ Bracelet",
    price: 2499,
    metal: "American Diamond / CZ",
    category: "Bracelets",
    rating: 4.7,
    imageUrl:
      "https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p-015",
    name: "Elara Gold-Plated Necklace",
    price: 1499,
    metal: "Gold-Plated",
    category: "Necklaces",
    rating: 4.4,
    imageUrl:
      "https://images.unsplash.com/photo-1518544801976-3e159e50e5bb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p-016",
    name: "Halo Silver-Plated Pendant",
    price: 799,
    metal: "Silver-Plated",
    category: "Pendants",
    rating: 4.2,
    imageUrl:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
  },
]

const PRICE_RANGES = [
  { id: "under-10k", label: "Under ₹10,000", min: 0, max: 10000 },
  { id: "10k-25k", label: "₹10,000 - ₹25,000", min: 10000, max: 25000 },
  { id: "25k-50k", label: "₹25,000 - ₹50,000", min: 25000, max: 50000 },
  { id: "above-50k", label: "Above ₹50,000", min: 50000, max: Infinity },
]

const METAL_TYPES = ["Gold-Plated", "American Diamond / CZ", "Silver-Plated"]
const CATEGORIES = ["Rings", "Necklaces", "Earrings", "Bracelets", "Pendants"]

const ProductListingPage = () => {
  const location = useLocation()
  const [selectedPrices, setSelectedPrices] = useState([])
  const [selectedMetals, setSelectedMetals] = useState([])
  const [selectedCategories, setSelectedCategories] = useState([])
  const [sortOption, setSortOption] = useState("default")
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [products, setProducts] = useState(PRODUCTS)
  const [error, setError] = useState("")

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const categoryParam = params.get("category")
    const normalized = categoryParam?.toLowerCase()

    const categoryMatch = CATEGORIES.find(
      (item) => item.toLowerCase() === normalized
    )

    const metalMap = {
      gold: "Gold-Plated",
      silver: "Silver-Plated",
      diamond: "American Diamond / CZ",
    }

    const metalMatch = normalized ? metalMap[normalized] : null

    setSelectedCategories(categoryMatch ? [categoryMatch] : [])
    setSelectedMetals(metalMatch ? [metalMatch] : [])
  }, [location.search])

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setIsLoading(true)
        setError("")
        const response = await productsAPI.getAll({ limit: 1000 })
        const mapped = response.data.map((item) => ({
          ...item,
          imageUrl: item.image_url,
          rating: item.rating || 4.5,
          price: Number(item.price),
        }))
        setProducts(mapped)
      } catch (loadError) {
        console.error("Failed to load products:", loadError)
        setError("Failed to load products. Please try again.")
        setProducts([])
      } finally {
        setIsLoading(false)
      }
    }

    loadProducts()
  }, [])

  const toggleSelection = (value, setState) => {
    setState((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    )
  }

  const clearFilters = () => {
    setSelectedPrices([])
    setSelectedMetals([])
    setSelectedCategories([])
  }

  const filteredProducts = useMemo(() => {
    let results = [...products]

    if (selectedPrices.length > 0) {
      results = results.filter((product) =>
        selectedPrices.some((priceId) => {
          const range = PRICE_RANGES.find((item) => item.id === priceId)
          if (!range) return false
          return product.price >= range.min && product.price < range.max
        })
      )
    }

    if (selectedMetals.length > 0) {
      results = results.filter((product) => selectedMetals.includes(product.metal))
    }

    if (selectedCategories.length > 0) {
      results = results.filter((product) =>
        selectedCategories.includes(product.category)
      )
    }

    if (sortOption === "price-low") {
      results.sort((a, b) => a.price - b.price)
    }

    if (sortOption === "price-high") {
      results.sort((a, b) => b.price - a.price)
    }

    if (sortOption === "newest") {
      results.sort((a, b) => b.id.localeCompare(a.id))
    }

    return results
  }, [selectedPrices, selectedMetals, selectedCategories, sortOption])

  const renderStars = (rating) => {
    const stars = []
    for (let index = 0; index < 5; index += 1) {
      const value = index + 1
      if (rating >= value) {
        stars.push(
          <RiStarFill key={`star-${index}`} className="h-4 w-4 text-[#C6A75E]" />
        )
      } else if (rating >= value - 0.5) {
        stars.push(
          <RiStarHalfLine
            key={`star-${index}`}
            className="h-4 w-4 text-[#C6A75E]"
          />
        )
      } else {
        stars.push(
          <RiStarFill key={`star-${index}`} className="h-4 w-4 text-[#E8E4DC]" />
        )
      }
    }
    return stars
  }

  const totalCount = products.length
  const visibleCount = filteredProducts.length
  const categoryParam = new URLSearchParams(location.search).get("category")
  const categoryLabel = categoryParam
    ? categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1)
    : ""

  return (
    <main className="bg-[#FAF7F2] text-[#2B2B2B]">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C6A75E]">
              Home / Shop{categoryLabel ? ` / ${categoryLabel}` : ""}
            </p>
            <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-[#2B2B2B]">Our Collection</h1>
          </div>

          <button
            type="button"
            aria-label="Open filters"
            onClick={() => setFiltersOpen(true)}
            className="flex items-center gap-2 rounded-full border border-[#C6A75E] bg-white px-5 py-2.5 text-sm font-medium text-[#2B2B2B] shadow-[0_2px_8px_rgba(0,0,0,0.05)] transition-all duration-300 hover:bg-[#FAF7F2] hover:border-[#C6A75E] hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] md:hidden"
          >
            <RiFilter3Line className="h-4 w-4" />
            Filters
          </button>
        </div>

        <div className="grid gap-8 sm:gap-10 lg:gap-12 lg:grid-cols-[280px_1fr]">
          <aside className="hidden lg:block lg:sticky lg:top-24 w-full lg:w-64">
            <div className="rounded-lg border border-[#E8E4DC] bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
              <div className="mb-8 flex items-center justify-between">
                <h2 className="font-serif text-lg font-light text-[#2B2B2B]">Refine By</h2>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs font-medium uppercase tracking-wider text-[#C6A75E] transition-all duration-300 hover:text-[#A68A4A]"
                >
                  Clear All
                </button>
              </div>

              <div className="space-y-10">
                <div>
                  <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]">Price Range</h3>
                  <div className="space-y-4">
                    {PRICE_RANGES.map((range) => (
                      <label
                        key={range.id}
                        className="flex cursor-pointer items-center gap-3 text-sm text-[#555555] transition-colors duration-200 hover:text-[#2B2B2B]"
                      >
                        <input
                          type="checkbox"
                          checked={selectedPrices.includes(range.id)}
                          onChange={() => toggleSelection(range.id, setSelectedPrices)}
                          className="h-4 w-4 rounded border-[#C6A75E] bg-white checked:bg-[#C6A75E] checked:border-[#C6A75E] accent-[#C6A75E] focus:ring-[#C6A75E] focus:ring-offset-0"
                        />
                        {range.label}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]">Metal Type</h3>
                  <div className="space-y-4">
                    {METAL_TYPES.map((metal) => (
                      <label
                        key={metal}
                        className="flex cursor-pointer items-center gap-3 text-sm text-[#555555] transition-colors duration-200 hover:text-[#2B2B2B]"
                      >
                        <input
                          type="checkbox"
                          checked={selectedMetals.includes(metal)}
                          onChange={() => toggleSelection(metal, setSelectedMetals)}
                          className="h-4 w-4 rounded border-[#C6A75E] bg-white checked:bg-[#C6A75E] checked:border-[#C6A75E] accent-[#C6A75E] focus:ring-[#C6A75E] focus:ring-offset-0"
                        />
                        {metal}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]">Category</h3>
                  <div className="space-y-4">
                    {CATEGORIES.map((categoryName) => (
                      <label
                        key={categoryName}
                        className="flex cursor-pointer items-center gap-3 text-sm text-[#555555] transition-colors duration-200 hover:text-[#2B2B2B]"
                      >
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(categoryName)}
                          onChange={() =>
                            toggleSelection(categoryName, setSelectedCategories)
                          }
                          className="h-4 w-4 rounded border-[#C6A75E] bg-white checked:bg-[#C6A75E] checked:border-[#C6A75E] accent-[#C6A75E] focus:ring-[#C6A75E] focus:ring-offset-0"
                        />
                        {categoryName}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <section>
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#E8E4DC] bg-white px-6 py-4 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
              <p className="text-sm font-medium text-[#555555]">
                Showing {visibleCount} of {totalCount} products
              </p>
              <select
                value={sortOption}
                onChange={(event) => setSortOption(event.target.value)}
                aria-label="Sort products"
                className="rounded-full border border-[#E8E4DC] bg-white px-5 py-2.5 text-sm text-[#2B2B2B] transition-all duration-300 hover:border-[#C6A75E] focus:border-[#C6A75E] focus:outline-none focus:ring-2 focus:ring-[#C6A75E]/30"
              >
                <option value="default">Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest First</option>
              </select>
            </div>

            {error && (
              <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
              {isLoading
                ? Array.from({ length: 12 }).map((_, index) => (
                    <div
                      key={`prod-skel-${index}`}
                      className="rounded-lg border border-[#E8E4DC] bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.05)]"
                    >
                      <Skeleton className="h-64 w-full" />
                      <Skeleton className="mt-5 h-5 w-3/4" />
                      <Skeleton className="mt-3 h-4 w-1/2" />
                      <Skeleton className="mt-5 h-10 w-full" />
                    </div>
                  ))
                : filteredProducts.length === 0
                ? (
                    <div className="col-span-full rounded-lg border border-[#E8E4DC] bg-white p-16 text-center shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
                      <RiFilter3Line className="mx-auto h-12 w-12 text-[#C6A75E] mb-4" />
                      <p className="font-serif text-lg text-[#555555]">
                        No products found.
                      </p>
                      <p className="mt-2 text-sm text-[#888888]">
                        Try adjusting your filters to discover more pieces.
                      </p>
                    </div>
                  )
                : filteredProducts.map((product, index) => (
                    <ScrollReveal key={product.id} delay={index * 50}>
                      <LuxuryProductCard product={product} />
                    </ScrollReveal>
                  ))}
            </div>
          </section>
        </div>
      </section>

      {filtersOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="absolute inset-0 bg-black/20"
            aria-hidden="true"
            onClick={() => setFiltersOpen(false)}
          />
          <div className="relative ml-auto h-full w-full max-w-sm overflow-y-auto bg-white p-7 shadow-lg">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="font-serif text-lg font-light text-[#2B2B2B]">Refine By</h2>
              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setFiltersOpen(false)}
                className="rounded-full border border-[#E8E4DC] p-2 text-[#555555] transition-colors duration-200 hover:bg-[#FAF7F2] hover:border-[#C6A75E] hover:text-[#C6A75E]"
              >
                <RiCloseLine className="h-5 w-5" />
              </button>
            </div>

              <button
                type="button"
                onClick={clearFilters}
                className="mb-8 text-xs font-medium uppercase tracking-wider text-[#C6A75E] transition-colors duration-200 hover:text-[#A68A4A]"
              >
                Clear All
              </button>

            <div className="space-y-10">
              <div>
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]">Price Range</h3>
                <div className="space-y-4">
                  {PRICE_RANGES.map((range) => (
                    <label
                      key={range.id}
                      className="flex cursor-pointer items-center gap-3 text-sm text-[#555555] transition-colors duration-200 hover:text-[#2B2B2B]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedPrices.includes(range.id)}
                        onChange={() => toggleSelection(range.id, setSelectedPrices)}
                        className="h-4 w-4 rounded border-[#C6A75E] bg-white checked:bg-[#C6A75E] checked:border-[#C6A75E] accent-[#C6A75E] focus:ring-[#C6A75E] focus:ring-offset-0"
                      />
                      {range.label}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]">Metal Type</h3>
                <div className="space-y-4">
                  {METAL_TYPES.map((metal) => (
                    <label
                      key={metal}
                      className="flex cursor-pointer items-center gap-3 text-sm text-[#555555] transition-colors duration-200 hover:text-[#2B2B2B]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedMetals.includes(metal)}
                        onChange={() => toggleSelection(metal, setSelectedMetals)}
                        className="h-4 w-4 rounded border-[#C6A75E] bg-white checked:bg-[#C6A75E] checked:border-[#C6A75E] accent-[#C6A75E] focus:ring-[#C6A75E] focus:ring-offset-0"
                      />
                      {metal}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]">Category</h3>
                <div className="space-y-4">
                  {CATEGORIES.map((categoryName) => (
                    <label
                      key={categoryName}
                      className="flex cursor-pointer items-center gap-3 text-sm text-[#555555] transition-colors duration-200 hover:text-[#2B2B2B]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(categoryName)}
                        onChange={() =>
                          toggleSelection(categoryName, setSelectedCategories)
                        }
                        className="h-4 w-4 rounded border-[#C6A75E] bg-white checked:bg-[#C6A75E] checked:border-[#C6A75E] accent-[#C6A75E] focus:ring-[#C6A75E] focus:ring-offset-0"
                      />
                      {categoryName}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default ProductListingPage

/* Usage Example:
import ProductListingPage from "./pages/ProductListingPage"

const App = () => (
  <ProductListingPage />
)
*/
