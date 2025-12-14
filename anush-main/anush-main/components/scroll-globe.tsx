"use client"

import { useEffect, useRef, useState } from "react"

export function ScrollGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rotationRef = useRef({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const lastScrollRef = useRef(0)
  const animationRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const size = 480
    canvas.width = size
    canvas.height = size

    const centerX = size / 2
    const centerY = size / 2
    const radius = size * 0.42

    const drawGlobe = () => {
      ctx.clearRect(0, 0, size, size)

      // Outer glow
      const outerGlow = ctx.createRadialGradient(centerX, centerY, radius * 0.8, centerX, centerY, radius * 1.3)
      outerGlow.addColorStop(0, "rgba(79, 140, 255, 0.15)")
      outerGlow.addColorStop(0.5, "rgba(122, 92, 255, 0.08)")
      outerGlow.addColorStop(1, "transparent")
      ctx.fillStyle = outerGlow
      ctx.fillRect(0, 0, size, size)

      // Main sphere gradient for 3D effect
      const sphereGradient = ctx.createRadialGradient(
        centerX - radius * 0.3,
        centerY - radius * 0.3,
        0,
        centerX,
        centerY,
        radius,
      )
      sphereGradient.addColorStop(0, "rgba(79, 140, 255, 0.12)")
      sphereGradient.addColorStop(0.3, "rgba(79, 140, 255, 0.08)")
      sphereGradient.addColorStop(0.6, "rgba(122, 92, 255, 0.05)")
      sphereGradient.addColorStop(0.9, "rgba(5, 6, 8, 0.8)")
      sphereGradient.addColorStop(1, "rgba(5, 6, 8, 0.95)")

      ctx.beginPath()
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
      ctx.fillStyle = sphereGradient
      ctx.fill()

      // Sphere edge glow
      ctx.beginPath()
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
      ctx.strokeStyle = "rgba(79, 140, 255, 0.35)"
      ctx.lineWidth = 2
      ctx.stroke()

      // Inner edge glow
      ctx.beginPath()
      ctx.arc(centerX, centerY, radius - 2, 0, Math.PI * 2)
      ctx.strokeStyle = "rgba(122, 92, 255, 0.2)"
      ctx.lineWidth = 1.5
      ctx.stroke()

      // Draw latitude lines with 3D projection
      ctx.strokeStyle = "rgba(79, 140, 255, 0.4)"
      ctx.lineWidth = 1

      for (let lat = -80; lat <= 80; lat += 20) {
        const latRad = (lat * Math.PI) / 180
        const y = centerY + radius * Math.sin(latRad)
        const latRadius = radius * Math.cos(latRad)

        if (latRadius > 0) {
          ctx.beginPath()
          ctx.ellipse(centerX, y, latRadius, latRadius * 0.3, 0, 0, Math.PI * 2)
          ctx.globalAlpha = 0.3 + Math.abs(Math.cos(latRad)) * 0.4
          ctx.stroke()
        }
      }
      ctx.globalAlpha = 1

      // Draw longitude lines with 3D rotation
      const numLongLines = 12
      for (let i = 0; i < numLongLines; i++) {
        const angle = (i / numLongLines) * Math.PI + rotationRef.current.y
        const visible = Math.cos(angle - rotationRef.current.y)

        if (visible > -0.3) {
          ctx.beginPath()
          ctx.strokeStyle = `rgba(79, 140, 255, ${0.1 + visible * 0.2})`

          for (let lat = -90; lat <= 90; lat += 5) {
            const latRad = (lat * Math.PI) / 180
            const x3d = Math.cos(latRad) * Math.sin(angle)
            const z3d = Math.cos(latRad) * Math.cos(angle)

            // Only draw if facing camera
            if (z3d > -0.3) {
              const x = centerX + radius * x3d
              const y = centerY + radius * Math.sin(latRad)

              if (lat === -90) {
                ctx.moveTo(x, y)
              } else {
                ctx.lineTo(x, y)
              }
            }
          }
          ctx.stroke()
        }
      }

      // Draw continents/landmasses as abstract shapes
      ctx.fillStyle = "rgba(79, 140, 255, 0.08)"
      const continents = [
        { cx: 0.1, cy: 0.3, rx: 0.15, ry: 0.2 },
        { cx: -0.3, cy: 0, rx: 0.2, ry: 0.25 },
        { cx: 0.4, cy: -0.2, rx: 0.12, ry: 0.15 },
        { cx: -0.1, cy: -0.4, rx: 0.25, ry: 0.1 },
        { cx: 0.2, cy: 0.5, rx: 0.1, ry: 0.08 },
      ]

      continents.forEach((cont) => {
        const angle = rotationRef.current.y
        const x3d = cont.cx * Math.cos(angle) - Math.sin(angle) * 0.5
        const z3d = cont.cx * Math.sin(angle) + Math.cos(angle) * 0.5

        if (z3d > 0) {
          const x = centerX + radius * x3d * 0.8
          const y = centerY + radius * cont.cy * 0.8
          const scale = 0.5 + z3d * 0.5

          ctx.beginPath()
          ctx.ellipse(x, y, radius * cont.rx * scale, radius * cont.ry * scale, 0, 0, Math.PI * 2)
          ctx.globalAlpha = z3d * 0.25
          ctx.fill()
        }
      })
      ctx.globalAlpha = 1

      // Highlight/specular reflection
      const highlight = ctx.createRadialGradient(
        centerX - radius * 0.4,
        centerY - radius * 0.4,
        0,
        centerX - radius * 0.4,
        centerY - radius * 0.4,
        radius * 0.6,
      )
      highlight.addColorStop(0, "rgba(255, 255, 255, 0.08)")
      highlight.addColorStop(0.5, "rgba(255, 255, 255, 0.03)")
      highlight.addColorStop(1, "transparent")

      ctx.beginPath()
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
      ctx.fillStyle = highlight
      ctx.fill()

      // Atmospheric rim glow
      const rim = ctx.createRadialGradient(centerX, centerY, radius * 0.85, centerX, centerY, radius * 1.1)
      rim.addColorStop(0, "transparent")
      rim.addColorStop(0.7, "rgba(79, 140, 255, 0.05)")
      rim.addColorStop(1, "rgba(79, 140, 255, 0.15)")

      ctx.beginPath()
      ctx.arc(centerX, centerY, radius * 1.05, 0, Math.PI * 2)
      ctx.fillStyle = rim
      ctx.fill()
    }

    const handleScroll = () => {
      const scrollY = window.scrollY
      const delta = scrollY - lastScrollRef.current

      if (scrollY > 200) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }

      rotationRef.current.y += delta * 0.003
      rotationRef.current.x += delta * 0.001

      lastScrollRef.current = scrollY
    }

    const animate = () => {
      // Continuous slow rotation even without scroll
      rotationRef.current.y += 0.002
      drawGlobe()
      animationRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    animate()

    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <div
      className={`fixed right-[5%] top-1/2 -translate-y-1/2 pointer-events-none -z-10 transition-all duration-1000 ${
        isVisible ? "opacity-40 translate-x-0" : "opacity-0 translate-x-20"
      }`}
      style={{
        filter: "drop-shadow(0 0 60px rgba(79, 140, 255, 0.3))",
      }}
    >
      <canvas ref={canvasRef} className="w-[400px] h-[400px] lg:w-[500px] lg:h-[500px]" />
    </div>
  )
}
