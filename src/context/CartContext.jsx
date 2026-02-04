import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { cartAPI } from "../api"
import { AuthContext } from "./AuthContext"

export const CartContext = createContext(null)

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const { isAuthenticated, user } = useContext(AuthContext)

  // Load cart from localStorage or API
  useEffect(() => {
    const loadCart = async () => {
      if (isAuthenticated) {
        // Load from API for logged-in users
        try {
          setLoading(true)
          const response = await cartAPI.get()
          const backendItems = response.data.items.map(item => ({
            id: item.product_id,
            cartItemId: item.id,
            name: item.name,
            price: item.price,
            imageUrl: item.image_url,
            metal: item.metal,
            category: item.category,
            quantity: item.quantity,
            stock_quantity: item.stock_quantity
          }))
          setItems(backendItems)
        } catch (error) {
          console.error("Failed to load cart from API:", error)
        } finally {
          setLoading(false)
        }
      } else {
        // Load from localStorage for guest users
        const saved = localStorage.getItem("luxe-cart")
        if (saved) {
          try {
            const parsed = JSON.parse(saved)
            if (Array.isArray(parsed)) setItems(parsed)
          } catch (error) {
            console.error("Failed to load cart", error)
          }
        }
      }
    }

    loadCart()
  }, [isAuthenticated])

  // Save to localStorage for guest users
  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.setItem("luxe-cart", JSON.stringify(items))
    }
  }, [items, isAuthenticated])

  const value = useMemo(
    () => ({
      cartItems: items,
      cartCount: items.reduce((sum, item) => sum + item.quantity, 0),
      loading,
      addToCart: async (product) => {
        if (isAuthenticated) {
          // Add to API cart
          try {
            await cartAPI.add(product.id, product.quantity || 1)
            // Refresh cart from API
            const response = await cartAPI.get()
            const backendItems = response.data.items.map(item => ({
              id: item.product_id,
              cartItemId: item.id,
              name: item.name,
              price: item.price,
              imageUrl: item.image_url,
              metal: item.metal,
              category: item.category,
              quantity: item.quantity,
              stock_quantity: item.stock_quantity
            }))
            setItems(backendItems)
          } catch (error) {
            console.error("Failed to add to cart:", error)
            throw error
          }
        } else {
          // Add to localStorage cart
          setItems((prev) => {
            const existing = prev.find((item) => item.id === product.id)
            if (existing) {
              return prev.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + (product.quantity || 1) }
                  : item
              )
            }
            return [...prev, { ...product, quantity: product.quantity || 1 }]
          })
        }
      },
      removeFromCart: async (id, cartItemId) => {
        if (isAuthenticated && cartItemId) {
          try {
            await cartAPI.remove(cartItemId)
            setItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId))
          } catch (error) {
            console.error("Failed to remove from cart:", error)
          }
        } else {
          setItems((prev) => prev.filter((item) => item.id !== id))
        }
      },
      updateQuantity: async (id, quantity, cartItemId) => {
        if (isAuthenticated && cartItemId) {
          try {
            await cartAPI.update(cartItemId, quantity)
            setItems((prev) =>
              prev.map((item) =>
                item.cartItemId === cartItemId
                  ? { ...item, quantity: Math.max(1, quantity) }
                  : item
              )
            )
          } catch (error) {
            console.error("Failed to update quantity:", error)
          }
        } else {
          setItems((prev) =>
            prev.map((item) =>
              item.id === id
                ? { ...item, quantity: Math.max(1, quantity) }
                : item
            )
          )
        }
      },
      clearCart: async () => {
        if (isAuthenticated) {
          try {
            await cartAPI.clear()
          } catch (error) {
            console.error("Failed to clear cart:", error)
          }
        }
        setItems([])
      },
    }),
    [items, loading, isAuthenticated]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
