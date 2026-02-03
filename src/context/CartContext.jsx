import { createContext, useContext, useEffect, useMemo, useState } from "react"

export const CartContext = createContext(null)

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([])

  useEffect(() => {
    const saved = localStorage.getItem("luxe-cart")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) setItems(parsed)
      } catch (error) {
        console.error("Failed to load cart", error)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("luxe-cart", JSON.stringify(items))
  }, [items])

  const value = useMemo(
    () => ({
      cartItems: items,
      cartCount: items.reduce((sum, item) => sum + item.quantity, 0),
      addToCart: (product) => {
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
      },
      removeFromCart: (id) =>
        setItems((prev) => prev.filter((item) => item.id !== id)),
      updateQuantity: (id, quantity) =>
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? { ...item, quantity: Math.max(1, quantity) }
              : item
          )
        ),
      clearCart: () => setItems([]),
    }),
    [items]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
