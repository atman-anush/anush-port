"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, User, Briefcase, Rocket, Mail } from "lucide-react"

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: User },
  { href: "/projects", label: "Projects", icon: Briefcase },
  { href: "/studio", label: "Studio", icon: Rocket },
  { href: "/contact", label: "Contact", icon: Mail },
]

export function Navigation() {
  const [isVisible, setIsVisible] = useState(true)
  const [lastScroll, setLastScroll] = useState(0)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY

      if (currentScroll <= 100) {
        setIsVisible(true)
      } else if (currentScroll > lastScroll) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }

      setLastScroll(currentScroll)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScroll])

  return (
    <nav
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
        isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      }`}
    >
      <div className="glass rounded-full px-3 py-3 flex items-center gap-1 shadow-lg shadow-black/20">
        {navLinks.map((link) => {
          const Icon = link.icon
          const isActive = pathname === link.href

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`group relative px-4 py-2.5 rounded-full flex items-center gap-2 text-sm font-medium transition-all duration-300 ${
                isActive ? "text-[#050608] bg-[#4F8CFF]" : "text-[#A9B0C2] hover:text-[#E6EAF2] hover:bg-white/10"
              }`}
              title={link.label}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden md:inline">{link.label}</span>

              {!isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#4F8CFF] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
