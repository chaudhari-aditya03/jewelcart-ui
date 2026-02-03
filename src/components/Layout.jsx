import { Outlet, useLocation } from "react-router-dom"
import Navbar from "./Navbar"
import Footer from "./Footer"

const Layout = () => {
  const { pathname } = useLocation()
  const hideFooter = pathname === "/login" || pathname === "/register"

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2B2B2B]">
      <Navbar />
      <main className="min-h-[70vh]">
        <Outlet />
      </main>
      {!hideFooter && <Footer />}
    </div>
  )
}

export default Layout
