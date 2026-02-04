import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { authAPI } from "../api"

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      const saved = localStorage.getItem("luxe-auth")
      if (saved) {
        try {
          const parsed = JSON.parse(saved)
          if (parsed?.token && parsed?.user) {
            // Verify token by fetching profile
            try {
              const response = await authAPI.getProfile()
              setUser(response.user)
              setIsAuthenticated(true)
            } catch (error) {
              console.error("Token validation failed:", error)
              localStorage.removeItem("luxe-auth")
            }
          }
        } catch (error) {
          console.error("Failed to load auth", error)
          localStorage.removeItem("luxe-auth")
        }
      }
      setLoading(false)
    }

    initAuth()
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      loading,
      login: async (email, password) => {
        try {
          const response = await authAPI.login({ email, password })
          const { user: userData, token } = response
          
          setUser(userData)
          setIsAuthenticated(true)
          localStorage.setItem("luxe-auth", JSON.stringify({ user: userData, token }))
          
          return { success: true, user: userData }
        } catch (error) {
          console.error("Login error:", error)
          return { success: false, message: error.message }
        }
      },
      register: async (userData) => {
        try {
          const response = await authAPI.register(userData)
          const { user: newUser, token } = response
          
          setUser(newUser)
          setIsAuthenticated(true)
          localStorage.setItem("luxe-auth", JSON.stringify({ user: newUser, token }))
          
          return { success: true, user: newUser }
        } catch (error) {
          console.error("Register error:", error)
          return { success: false, message: error.message }
        }
      },
      logout: () => {
        setUser(null)
        setIsAuthenticated(false)
        localStorage.removeItem("luxe-auth")
        localStorage.removeItem("luxe-cart") // Also clear cart on logout
      },
    }),
    [isAuthenticated, user, loading]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
