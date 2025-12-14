"use client"

import type React from "react"

import { useRef, useState } from "react"
import Image from "next/image"

interface InteractiveImageProps {
  src: string
  alt: string
  className?: string
  priority?: boolean
}

export function InteractiveImage({ src, alt, className = "", priority = false }: InteractiveImageProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isWaving, setIsWaving] = useState(false)
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([])
  const rippleIdRef = useRef(0)

  const handleInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    // Get position for ripple
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return

    let clientX: number, clientY: number

    if ("touches" in e) {
      clientX = e.touches[0].clientX
      clientY = e.touches[0].clientY
    } else {
      clientX = e.clientX
      clientY = e.clientY
    }

    const x = ((clientX - rect.left) / rect.width) * 100
    const y = ((clientY - rect.top) / rect.height) * 100

    // Add ripple
    const newRipple = { id: rippleIdRef.current++, x, y }
    setRipples((prev) => [...prev, newRipple])

    // Remove ripple after animation
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id))
    }, 1000)

    // Trigger wave effect
    setIsWaving(true)
    setTimeout(() => setIsWaving(false), 600)
  }

  return (
    <div
      ref={containerRef}
      className={`relative cursor-pointer overflow-hidden ${className}`}
      onClick={handleInteraction}
      onTouchStart={handleInteraction}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Wave ripples on touch/click */}
      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          className="absolute pointer-events-none z-20"
          style={{
            left: `${ripple.x}%`,
            top: `${ripple.y}%`,
            transform: "translate(-50%, -50%)",
          }}
        >
          <div
            className="w-4 h-4 rounded-full border-2 border-[#4F8CFF]"
            style={{
              animation: "touchRipple 1s ease-out forwards",
            }}
          />
          <div
            className="absolute inset-0 w-4 h-4 rounded-full border-2 border-[#7A5CFF]"
            style={{
              animation: "touchRipple 1s ease-out 0.2s forwards",
            }}
          />
        </div>
      ))}

      {/* Image container with wave/spin effect */}
      <div
        className={`relative w-full h-full transition-transform duration-500 ${
          isWaving ? "scale-[1.03] rotate-[2deg]" : "scale-100 rotate-0"
        }`}
        style={{
          animation: isWaving ? "waveSpinEffect 0.6s ease-out" : "none",
        }}
      >
        {/* Outer glow ring */}
        <div
          className="absolute -inset-4 rounded-full opacity-50"
          style={{
            background: "radial-gradient(circle, rgba(79, 140, 255, 0.3) 0%, transparent 70%)",
            filter: "blur(20px)",
            animation: isWaving ? "pulseGlow 0.6s ease-out" : "none",
          }}
        />

        {/* Animated border rings */}
        <div className="absolute -inset-2 rounded-3xl border border-[#4F8CFF]/30 animate-[spinSlow_20s_linear_infinite]" />
        <div className="absolute -inset-4 rounded-3xl border border-[#7A5CFF]/20 animate-[spinSlow_30s_linear_infinite_reverse]" />

        {/* Glass frame */}
        <div className="relative w-full h-full rounded-3xl glass overflow-hidden p-2 shadow-2xl">
          <div className="relative w-full h-full rounded-2xl overflow-hidden">
            <Image src={src || "/placeholder.svg"} alt={alt} fill className="object-cover" priority={priority} />

            {/* Glossy overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />

            {/* Wave overlay on interaction */}
            {isWaving && (
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "radial-gradient(circle at center, rgba(79, 140, 255, 0.3) 0%, transparent 50%)",
                  animation: "waveExpand 0.6s ease-out",
                }}
              />
            )}
          </div>
        </div>

        {/* Corner glows */}
        <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-[#4F8CFF]/20 blur-2xl" />
        <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-[#7A5CFF]/20 blur-2xl" />
      </div>
    </div>
  )
}
