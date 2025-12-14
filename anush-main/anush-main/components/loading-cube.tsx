"use client"

import { useEffect, useState, useRef } from "react"

export function LoadingCube() {
  const [isVisible, setIsVisible] = useState(true)
  const [isFadingOut, setIsFadingOut] = useState(false)
  const cubeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Start fade out after 2 seconds
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true)
    }, 2000)

    // Remove component after fade animation
    const removeTimer = setTimeout(() => {
      setIsVisible(false)
    }, 2800)

    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(removeTimer)
    }
  }, [])

  if (!isVisible) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center transition-opacity duration-700 ${
        isFadingOut ? "opacity-0" : "opacity-100"
      }`}
      style={{
        background: "radial-gradient(ellipse at center, #0a0c10 0%, #050608 100%)",
      }}
    >
      {/* Ambient glow behind cube */}
      <div
        className="absolute w-96 h-96 rounded-full opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(79, 140, 255, 0.4) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* 3D Cube Container */}
      <div
        className="relative"
        style={{
          width: "160px",
          height: "160px",
          perspective: "800px",
        }}
      >
        <div
          ref={cubeRef}
          className="w-full h-full relative"
          style={{
            transformStyle: "preserve-3d",
            animation: "smoothCubeRotate 3s cubic-bezier(0.4, 0, 0.2, 1) infinite",
          }}
        >
          {/* Front */}
          <div
            className="absolute w-full h-full"
            style={{
              transform: "translateZ(80px)",
              background: "linear-gradient(135deg, rgba(79, 140, 255, 0.1) 0%, rgba(5, 6, 8, 0.8) 100%)",
              border: "2px solid rgba(79, 140, 255, 0.8)",
              boxShadow: "0 0 40px rgba(79, 140, 255, 0.4), inset 0 0 40px rgba(79, 140, 255, 0.1)",
              backdropFilter: "blur(10px)",
            }}
          />
          {/* Back */}
          <div
            className="absolute w-full h-full"
            style={{
              transform: "rotateY(180deg) translateZ(80px)",
              background: "linear-gradient(135deg, rgba(122, 92, 255, 0.1) 0%, rgba(5, 6, 8, 0.8) 100%)",
              border: "2px solid rgba(122, 92, 255, 0.8)",
              boxShadow: "0 0 40px rgba(122, 92, 255, 0.4), inset 0 0 40px rgba(122, 92, 255, 0.1)",
              backdropFilter: "blur(10px)",
            }}
          />
          {/* Right */}
          <div
            className="absolute w-full h-full"
            style={{
              transform: "rotateY(90deg) translateZ(80px)",
              background: "linear-gradient(135deg, rgba(79, 140, 255, 0.08) 0%, rgba(5, 6, 8, 0.8) 100%)",
              border: "2px solid rgba(79, 140, 255, 0.7)",
              boxShadow: "0 0 30px rgba(79, 140, 255, 0.3), inset 0 0 30px rgba(79, 140, 255, 0.1)",
              backdropFilter: "blur(10px)",
            }}
          />
          {/* Left */}
          <div
            className="absolute w-full h-full"
            style={{
              transform: "rotateY(-90deg) translateZ(80px)",
              background: "linear-gradient(135deg, rgba(122, 92, 255, 0.08) 0%, rgba(5, 6, 8, 0.8) 100%)",
              border: "2px solid rgba(122, 92, 255, 0.7)",
              boxShadow: "0 0 30px rgba(122, 92, 255, 0.3), inset 0 0 30px rgba(122, 92, 255, 0.1)",
              backdropFilter: "blur(10px)",
            }}
          />
          {/* Top */}
          <div
            className="absolute w-full h-full"
            style={{
              transform: "rotateX(90deg) translateZ(80px)",
              background: "linear-gradient(135deg, rgba(79, 140, 255, 0.15) 0%, rgba(5, 6, 8, 0.7) 100%)",
              border: "2px solid rgba(79, 140, 255, 0.9)",
              boxShadow: "0 0 50px rgba(79, 140, 255, 0.5), inset 0 0 40px rgba(79, 140, 255, 0.15)",
              backdropFilter: "blur(10px)",
            }}
          />
          {/* Bottom */}
          <div
            className="absolute w-full h-full"
            style={{
              transform: "rotateX(-90deg) translateZ(80px)",
              background: "linear-gradient(135deg, rgba(122, 92, 255, 0.05) 0%, rgba(5, 6, 8, 0.9) 100%)",
              border: "2px solid rgba(122, 92, 255, 0.6)",
              boxShadow: "0 0 30px rgba(122, 92, 255, 0.3), inset 0 0 30px rgba(122, 92, 255, 0.1)",
              backdropFilter: "blur(10px)",
            }}
          />
        </div>
      </div>

      {/* Loading text */}
      <div className="absolute bottom-1/4 text-center">
        <p className="text-[#4F8CFF] text-lg font-medium tracking-widest animate-pulse">LOADING</p>
        <div className="flex justify-center gap-1 mt-2">
          <span className="w-2 h-2 bg-[#4F8CFF] rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
          <span className="w-2 h-2 bg-[#4F8CFF] rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
          <span className="w-2 h-2 bg-[#4F8CFF] rounded-full animate-bounce" style={{ animationDelay: "0.4s" }} />
        </div>
      </div>
    </div>
  )
}
