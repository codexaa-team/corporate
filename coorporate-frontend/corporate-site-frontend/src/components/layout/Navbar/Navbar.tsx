"use client"
import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
// import { NAV_ITEMS } from "@/config/navigation"; // No longer needed if navigation is dynamic
import { useGetSettingsQuery as useSettingsQuery } from "@/redux/api/settingsApi" // Your actual Redux hook

// Mock data for demonstration since Redux queries are not available in this environment
// In your actual project, remove this mock and keep your original import
// type NavItem = {
//   name: string;
//   href: string;
//   subItems?: NavItem[];
// };
// const NAV_ITEMS: NavItem[] = [
//   { name: "Home", href: "/" },
//   { name: "Services", href: "/services" },
//   { name: "Products", href: "/products" },
//   { name: "Contact", href: "/contact" },
// ];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [openMobileSubMenus, setOpenMobileSubMenus] = useState<Record<string, boolean>>({})
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  const { data: settingsData } = useSettingsQuery()
  // Fix: settingsData may be undefined or not have a 'data' property of the expected shape.
  // Use optional chaining and type assertion to avoid TS error.
  const settings = (settingsData && typeof settingsData === "object" && "data" in settingsData)
    ? (settingsData as { data: any }).data
    : {}

  // Dynamic data with fallbacks
  const navLogoSrc = settings?.navLogo || "/placeholder.svg?height=48&width=140&text=Logo"
  const dynamicNavItems = Array.isArray(settings?.navigation)
    ? settings.navigation.filter((item: any) => item && item.enabled)
    : []
  const dynamicPhoneNumber = settings?.footer?.locations?.[0]?.phone || "+880 1234-567890"

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false)
        setOpenMobileSubMenus({})
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMobileMenu()
    }
    window.addEventListener("scroll", handleScroll)
    window.addEventListener("resize", handleResize)
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen && mobileMenuRef.current) {
      const firstFocusableElement = mobileMenuRef.current.querySelector(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ) as HTMLElement
      if (firstFocusableElement) {
        firstFocusableElement.focus()
      }
    }
  }, [isMobileMenuOpen])

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
    setOpenMobileSubMenus({})
  }

  const isActiveRoute = (href: string) => pathname === href

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-2xl border-b border-gray-100"
            : "bg-gradient-to-r from-blue-50/90 via-white/90 to-purple-50/90 backdrop-blur-sm"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Image
                src={navLogoSrc || "/placeholder.svg"}
                alt="Janata Logo"
                width={140}
                height={48}
                className="object-contain h-12 w-auto"
                priority
              />
            </Link>
            {/* Desktop Nav */}
            <div className="hidden lg:flex justify-between">
              {dynamicNavItems.map((item: { title: string; url: string }) => (
                <motion.div key={item.title} className="relative group">
                  <Link
                    href={item.url}
                    className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${
                      isActiveRoute(item.url)
                        ? "bg-[#164897] text-white shadow-md"
                        : "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                    }`}
                  >
                    <span>{item.title}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
            <Link
              href={`tel:${dynamicPhoneNumber.replace(/\s/g, "")}`} // Remove spaces for tel: link
              className="text-gray-700 hidden lg:block hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300 p-2 font-semibold text-sm"
            >
              📞 {dynamicPhoneNumber}
            </Link>
            {/* Mobile Toggle */}
            <div className="flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/50"
              onClick={closeMobileMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="absolute top-0 left-0 w-80 max-w-[85vw] h-full bg-white/95 backdrop-blur-md shadow-2xl"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-5 border-b border-gray-100">
                  <Link href="/" className="flex items-center space-x-3" onClick={closeMobileMenu}>
                    {/* Mobile Menu Logo */}
                    <Image
                      src={navLogoSrc || "/placeholder.svg"}
                      alt="Janata Logo"
                      width={140}
                      height={48}
                      className="object-contain h-12 w-auto"
                      priority
                    />
                  </Link>
                  <button
                    onClick={closeMobileMenu}
                    className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-all duration-300"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4">
                  {dynamicNavItems.map((item: { title: string; url: string }) => (
                    <Link
                      key={item.title}
                      href={item.url}
                      className="block px-4 py-2 text-sm text-gray-800 rounded-xl hover:bg-blue-50"
                      onClick={closeMobileMenu}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Spacer */}
      <div className="h-20"></div>
    </>
  )
}

export default Navbar
