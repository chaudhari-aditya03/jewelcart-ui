import { useEffect, useState } from "react"
import { Navigate } from "react-router-dom"
import {
  RiAddLine,
  RiEditLine,
  RiDeleteBinLine,
  RiSearchLine,
  RiCloseLine,
  RiSaveLine,
  RiEyeLine,
  RiImageAddLine
} from "react-icons/ri"
import { useAuth } from "../context/AuthContext"
import { productsAPI } from "../api"

const AdminProducts = () => {
  const { user, isAuthenticated } = useAuth()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    metal: "",
    category: "",
    stock_quantity: "",
    image_url: "",
    is_featured: false,
    is_active: true
  })
  const [formError, setFormError] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  useEffect(() => {
    if (isAuthenticated && user?.role === 'admin') {
      loadProducts()
    }
  }, [isAuthenticated, user])

  const loadProducts = async () => {
    try {
      setLoading(true)
      const response = await productsAPI.getAll()
      setProducts(response.data)
    } catch (err) {
      console.error("Failed to load products:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      metal: "",
      category: "",
      stock_quantity: "",
      image_url: "",
      is_featured: false,
      is_active: true
    })
    setEditingProduct(null)
    setFormError("")
  }

  const openAddModal = () => {
    resetForm()
    setShowModal(true)
  }

  const openEditModal = (product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      description: product.description || "",
      price: product.price,
      metal: product.metal || "",
      category: product.category,
      stock_quantity: product.stock_quantity,
      image_url: product.image_url || "",
      is_featured: product.is_featured || false,
      is_active: product.is_active !== false
    })
    setShowModal(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError("")

    if (!formData.name || !formData.price || !formData.category) {
      setFormError("Name, price, and category are required")
      return
    }

    try {
      if (editingProduct) {
        await productsAPI.update(editingProduct.id, formData)
        setSuccessMessage("Product updated successfully!")
      } else {
        await productsAPI.create(formData)
        setSuccessMessage("Product created successfully!")
      }
      
      setShowModal(false)
      resetForm()
      loadProducts()
      setTimeout(() => setSuccessMessage(""), 3000)
    } catch (err) {
      setFormError(err.message || "Failed to save product")
    }
  }

  const handleDelete = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return
    }

    try {
      await productsAPI.delete(productId)
      setSuccessMessage("Product deleted successfully!")
      loadProducts()
      setTimeout(() => setSuccessMessage(""), 3000)
    } catch (err) {
      setFormError(err.message || "Failed to delete product")
    }
  }

  const toggleFeatured = async (product) => {
    try {
      await productsAPI.update(product.id, { is_featured: !product.is_featured })
      loadProducts()
    } catch (err) {
      console.error("Failed to update product:", err)
    }
  }

  const toggleActive = async (product) => {
    try {
      await productsAPI.update(product.id, { is_active: !product.is_active })
      loadProducts()
    } catch (err) {
      console.error("Failed to update product:", err)
    }
  }

  if (!isAuthenticated || user?.role !== 'admin') {
    return <Navigate to="/login" replace />
  }

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !selectedCategory || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const categories = [...new Set(products.map(p => p.category))]

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="min-h-screen bg-[#FFFFF5] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2A2A2A] to-[#4A4A4A] text-white py-8 px-6">
        <div className="mx-auto max-w-7xl">
          <h1 className="font-serif text-3xl font-bold mb-2">Product Management</h1>
          <p className="text-neutral-300">Manage your product catalog</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl">
            {successMessage}
          </div>
        )}

        {/* Toolbar */}
        <div className="bg-white rounded-2xl p-6 shadow-md mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1 w-full md:w-auto">
              <div className="relative">
                <RiSearchLine className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4A4A4A]" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-neutral-200 rounded-full focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50"
                />
              </div>
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-neutral-200 rounded-full focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <button
              onClick={openAddModal}
              className="flex items-center gap-2 px-6 py-3 bg-[#D4AF37] text-[#2A2A2A] rounded-full font-semibold hover:bg-[#C9A227] transition-all shadow-md"
            >
              <RiAddLine className="text-xl" />
              Add Product
            </button>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-md animate-pulse">
                <div className="h-48 bg-neutral-200 rounded-xl mb-4"></div>
                <div className="h-6 bg-neutral-200 rounded mb-2"></div>
                <div className="h-4 bg-neutral-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all">
                <div className="relative h-48">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {!product.is_active && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                        Inactive
                      </span>
                    </div>
                  )}
                  {product.is_featured && (
                    <div className="absolute top-3 right-3 bg-[#D4AF37] text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Featured
                    </div>
                  )}
                  <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-semibold">
                    Stock: {product.stock_quantity}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-lg font-bold text-[#2A2A2A] mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-[#4A4A4A] mb-2 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs px-2 py-1 bg-neutral-100 rounded-full">
                      {product.category}
                    </span>
                    {product.metal && (
                      <span className="text-xs px-2 py-1 bg-neutral-100 rounded-full">
                        {product.metal}
                      </span>
                    )}
                  </div>
                  <p className="text-xl font-bold text-[#D4AF37] mb-4">
                    {formatCurrency(product.price)}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditModal(product)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-all text-sm font-semibold"
                    >
                      <RiEditLine />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all text-sm font-semibold"
                    >
                      <RiDeleteBinLine />
                    </button>
                  </div>

                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => toggleFeatured(product)}
                      className={`flex-1 px-3 py-2 text-xs rounded-full transition-all ${
                        product.is_featured
                          ? 'bg-[#D4AF37] text-white'
                          : 'bg-neutral-100 text-[#4A4A4A] hover:bg-neutral-200'
                      }`}
                    >
                      {product.is_featured ? '⭐ Featured' : 'Mark Featured'}
                    </button>
                    <button
                      onClick={() => toggleActive(product)}
                      className={`flex-1 px-3 py-2 text-xs rounded-full transition-all ${
                        product.is_active
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {product.is_active ? 'Active' : 'Inactive'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#4A4A4A] text-lg">No products found</p>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-neutral-200 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#2A2A2A]">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-neutral-100 rounded-full transition-all"
              >
                <RiCloseLine className="text-2xl" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6">
              {formError && (
                <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
                  {formError}
                </div>
              )}

              <div className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50"
                    placeholder="e.g., Gold Diamond Ring"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50"
                    placeholder="Product description..."
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50"
                    placeholder="1999.99"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">
                    Stock Quantity *
                  </label>
                  <input
                    type="number"
                    name="stock_quantity"
                    value={formData.stock_quantity}
                    onChange={handleInputChange}
                    required
                    min="0"
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50"
                    placeholder="50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50"
                  >
                    <option value="">Select Category</option>
                    <option value="Rings">Rings</option>
                    <option value="Necklaces">Necklaces</option>
                    <option value="Earrings">Earrings</option>
                    <option value="Bracelets">Bracelets</option>
                    <option value="Pendants">Pendants</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">
                    Metal Type
                  </label>
                  <select
                    name="metal"
                    value={formData.metal}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50"
                  >
                    <option value="">Select Metal</option>
                    <option value="Gold-Plated">Gold-Plated</option>
                    <option value="Silver-Plated">Silver-Plated</option>
                    <option value="American Diamond / CZ">American Diamond / CZ</option>
                    <option value="Sterling Silver">Sterling Silver</option>
                    <option value="Rose Gold">Rose Gold</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">
                    Image URL
                  </label>
                  <input
                    type="url"
                    name="image_url"
                    value={formData.image_url}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div className="md:col-span-2 flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="is_featured"
                      checked={formData.is_featured}
                      onChange={handleInputChange}
                      className="w-5 h-5 rounded border-neutral-300 text-[#D4AF37] focus:ring-[#D4AF37]"
                    />
                    <span className="text-sm font-semibold text-[#2A2A2A]">Featured Product</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="is_active"
                      checked={formData.is_active}
                      onChange={handleInputChange}
                      className="w-5 h-5 rounded border-neutral-300 text-[#D4AF37] focus:ring-[#D4AF37]"
                    />
                    <span className="text-sm font-semibold text-[#2A2A2A]">Active</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-6 py-3 border border-neutral-300 text-[#2A2A2A] rounded-full font-semibold hover:bg-neutral-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-[#D4AF37] text-[#2A2A2A] rounded-full font-semibold hover:bg-[#C9A227] transition-all"
                >
                  <RiSaveLine />
                  {editingProduct ? 'Update' : 'Create'} Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminProducts
