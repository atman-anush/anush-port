"use client"

import { useEffect, useRef, useState } from "react"

interface Star {
  x: number
  y: number
  z: number
  size: number
  brightness: number
}

export function StarsRocket() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const starsRef = useRef<Star[]>([])
  const [rocketY, setRocketY] = useState(100)
  const scrollRef = useRef(0)
  const animationRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initStars()
    }

    const initStars = () => {
      const stars: Star[] = []
      const numStars = 200

      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: Math.random() * 3 + 0.5,
          size: Math.random() * 2 + 0.5,
          brightness: Math.random() * 0.5 + 0.5,
        })
      }
      starsRef.current = stars
    }

    const handleScroll = () => {
      const scrollY = window.scrollY
      const maxScroll = document.body.scrollHeight - window.innerHeight
      const scrollPercent = scrollY / maxScroll

      // Rocket moves from bottom to top as user scrolls
      const newRocketY = 100 - scrollPercent * 120 // Goes from 100% to -20%
      setRocketY(newRocketY)

      scrollRef.current = scrollY
    }

    const drawStars = () => {
      if (!ctx || !canvas) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const scrollSpeed = scrollRef.current * 0.04

      starsRef.current.forEach((star) => {
        // Move stars based on scroll (parallax)
        let y = (star.y + scrollSpeed * star.z) % canvas.height
        if (y < 0) y += canvas.height

        // Twinkle effect
        const twinkle = Math.sin(Date.now() * 0.003 + star.x) * 0.2 + 0.6

        // Draw star glow
        const glowSize = star.size * 3
        const gradient = ctx.createRadialGradient(star.x, y, 0, star.x, y, glowSize)
        gradient.addColorStop(0, `rgba(79, 140, 255, ${star.brightness * twinkle * 0.2})`)
        gradient.addColorStop(1, "transparent")

        ctx.beginPath()
        ctx.arc(star.x, y, glowSize, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        // Draw star core
        ctx.beginPath()
        ctx.arc(star.x, y, star.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${star.brightness * twinkle * 0.6})`
        ctx.fill()
      })

      animationRef.current = requestAnimationFrame(drawStars)
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)
    window.addEventListener("scroll", handleScroll, { passive: true })
    drawStars()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("scroll", handleScroll)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none -z-10 opacity-40" />

      <div
        className="fixed right-8 pointer-events-none -z-10 transition-all duration-300 opacity-50"
        style={{
          top: `${rocketY}%`,
          transform: "translateY(-50%) rotate(-15deg)",
          filter: "drop-shadow(0 0 20px rgba(79, 140, 255, 0.3))",
        }}
      >
        <svg width="60" height="100" viewBox="0 0 60 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Rocket body */}
          <path
            d="M30 0 C30 0 45 20 45 50 C45 70 40 85 30 100 C20 85 15 70 15 50 C15 20 30 0 30 0Z"
            fill="url(#rocketGradient)"
            stroke="rgba(79, 140, 255, 0.8)"
            strokeWidth="2"
          />
          {/* Window */}
          <circle cx="30" cy="35" r="8" fill="#050608" stroke="rgba(79, 140, 255, 0.9)" strokeWidth="2" />
          <circle cx="30" cy="35" r="5" fill="rgba(79, 140, 255, 0.3)" />
          {/* Fins */}
          <path d="M15 60 L5 80 L15 75 Z" fill="rgba(122, 92, 255, 0.8)" stroke="rgba(122, 92, 255, 0.9)" />
          <path d="M45 60 L55 80 L45 75 Z" fill="rgba(122, 92, 255, 0.8)" stroke="rgba(122, 92, 255, 0.9)" />
          {/* Flame */}
          <ellipse cx="30" cy="105" rx="10" ry="15" fill="url(#flameGradient)" className="animate-pulse" />
          <ellipse cx="30" cy="108" rx="6" ry="10" fill="url(#flameInner)" className="animate-pulse" />
          {/* Gradients */}
          <defs>
            <linearGradient id="rocketGradient" x1="30" y1="0" x2="30" y2="100">
              <stop offset="0%" stopColor="rgba(79, 140, 255, 0.9)" />
              <stop offset="50%" stopColor="rgba(79, 140, 255, 0.6)" />
              <stop offset="100%" stopColor="rgba(122, 92, 255, 0.8)" />
            </linearGradient>
            <linearGradient id="flameGradient" x1="30" y1="95" x2="30" y2="120">
              <stop offset="0%" stopColor="rgba(255, 200, 100, 0.9)" />
              <stop offset="50%" stopColor="rgba(255, 120, 50, 0.8)" />
              <stop offset="100%" stopColor="rgba(255, 50, 50, 0)" />
            </linearGradient>
            <linearGradient id="flameInner" x1="30" y1="100" x2="30" y2="118">
              <stop offset="0%" stopColor="rgba(255, 255, 200, 1)" />
              <stop offset="100%" stopColor="rgba(255, 150, 50, 0)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Rocket trail */}
        <div
          className="absolute top-full left-1/2 -translate-x-1/2 w-1 opacity-60"
          style={{
            height: "200px",
            background: "linear-gradient(to bottom, rgba(255, 150, 50, 0.6), rgba(79, 140, 255, 0.3), transparent)",
            filter: "blur(3px)",
          }}
        />
      </div>
    </>
  )
}
