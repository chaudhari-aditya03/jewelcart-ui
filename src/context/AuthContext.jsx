import { createContext, useContext, useEffect, useMemo, useState } from "react"

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("luxe-auth")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (parsed?.user) {
          setUser(parsed.user)
          setIsAuthenticated(true)
        }
      } catch (error) {
        console.error("Failed to load auth", error)
      }
    }
  }, [])

  useEffect(() => {
    if (isAuthenticated && user) {
      localStorage.setItem("luxe-auth", JSON.stringify({ user }))
    } else {
      localStorage.removeItem("luxe-auth")
    }
  }, [isAuthenticated, user])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      login: (email, name = "LuxeAura Client") => {
        const nextUser = { name, email }
        setUser(nextUser)
        setIsAuthenticated(true)
      },
      logout: () => {
        setUser(null)
        setIsAuthenticated(false)
      },
    }),
    [isAuthenticated, user]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
