"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"

export function PageTransition({ children }: { children: React.ReactNode }) {
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [showContent, setShowContent] = useState(true)
  const [pullBack, setPullBack] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setPullBack(true)
    setShowContent(false)

    const timer1 = setTimeout(() => {
      setIsTransitioning(true)
    }, 300)

    const timer2 = setTimeout(() => {
      setPullBack(false)
      setShowContent(true)
    }, 800)

    const timer3 = setTimeout(() => {
      setIsTransitioning(false)
    }, 1400)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [pathname])

  return (
    <>
      <div
        className={`page-transition-overlay transition-opacity duration-500 ${
          isTransitioning ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="cube-loader">
          <div className="cube">
            <div className="cube-face front" />
            <div className="cube-face back" />
            <div className="cube-face right" />
            <div className="cube-face left" />
            <div className="cube-face top" />
            <div className="cube-face bottom" />
          </div>
        </div>
      </div>

      <div
        className={`transition-all duration-700 ${showContent ? "opacity-100" : "opacity-0"}`}
        style={{
          perspective: "1200px",
          transformStyle: "preserve-3d",
          transform: pullBack ? "translateZ(-100px) scale(0.95)" : "translateZ(0) scale(1)",
          transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.7s",
        }}
      >
        {children}
      </div>
    </>
  )
}
