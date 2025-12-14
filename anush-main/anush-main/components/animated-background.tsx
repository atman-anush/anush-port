"use client"

import { useEffect, useRef, useCallback } from "react"

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  opacity: number
  targetOpacity: number
  size: number
}

interface EnergyWave {
  x: number
  y: number
  angle: number
  length: number
  speed: number
  opacity: number
}

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodesRef = useRef<Node[]>([])
  const wavesRef = useRef<EnergyWave[]>([])
  const mouseRef = useRef({ x: 0, y: 0 })
  const animationRef = useRef<number>()
  const gridOffsetRef = useRef(0)
  const timeRef = useRef(0)

  const initNodes = useCallback((width: number, height: number) => {
    const nodeCount = Math.min(50, Math.floor((width * height) / 25000))
    const nodes: Node[] = []

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        opacity: 0,
        targetOpacity: Math.random() * 0.8 + 0.3,
        size: Math.random() * 2.5 + 1.5,
      })
    }

    nodesRef.current = nodes
  }, [])

  const initWaves = useCallback((width: number, height: number) => {
    const waveCount = 8
    const waves: EnergyWave[] = []

    for (let i = 0; i < waveCount; i++) {
      waves.push({
        x: Math.random() * width,
        y: Math.random() * height,
        angle: Math.random() * Math.PI * 2,
        length: Math.random() * 200 + 100,
        speed: Math.random() * 0.5 + 0.2,
        opacity: Math.random() * 0.3 + 0.1,
      })
    }

    wavesRef.current = waves
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initNodes(canvas.width, canvas.height)
      initWaves(canvas.width, canvas.height)
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    window.addEventListener("mousemove", handleMouseMove)

    const drawGradientLayer = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
      const gradient1 = ctx.createRadialGradient(
        width * 0.3 + Math.sin(time * 0.0003) * 100,
        height * 0.3 + Math.cos(time * 0.0004) * 100,
        0,
        width * 0.5,
        height * 0.5,
        width * 0.8,
      )
      gradient1.addColorStop(0, "rgba(79, 140, 255, 0.06)")
      gradient1.addColorStop(0.5, "rgba(122, 92, 255, 0.03)")
      gradient1.addColorStop(1, "rgba(5, 6, 8, 0)")
      ctx.fillStyle = gradient1
      ctx.fillRect(0, 0, width, height)

      const gradient2 = ctx.createRadialGradient(
        width * 0.7 + Math.cos(time * 0.0005) * 80,
        height * 0.6 + Math.sin(time * 0.0003) * 80,
        0,
        width * 0.6,
        height * 0.6,
        width * 0.7,
      )
      gradient2.addColorStop(0, "rgba(122, 92, 255, 0.05)")
      gradient2.addColorStop(0.6, "rgba(79, 140, 255, 0.02)")
      gradient2.addColorStop(1, "rgba(5, 6, 8, 0)")
      ctx.fillStyle = gradient2
      ctx.fillRect(0, 0, width, height)
    }

    const drawEnergyWaves = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      const waves = wavesRef.current

      waves.forEach((wave) => {
        // Update wave position
        wave.x += Math.cos(wave.angle) * wave.speed
        wave.y += Math.sin(wave.angle) * wave.speed

        // Wrap around
        if (wave.x < -200) wave.x = width + 200
        if (wave.x > width + 200) wave.x = -200
        if (wave.y < -200) wave.y = height + 200
        if (wave.y > height + 200) wave.y = -200

        // Draw wave
        const gradient = ctx.createLinearGradient(
          wave.x,
          wave.y,
          wave.x + Math.cos(wave.angle) * wave.length,
          wave.y + Math.sin(wave.angle) * wave.length,
        )
        gradient.addColorStop(0, `rgba(79, 140, 255, 0)`)
        gradient.addColorStop(0.5, `rgba(79, 140, 255, ${wave.opacity})`)
        gradient.addColorStop(1, `rgba(122, 92, 255, 0)`)

        ctx.strokeStyle = gradient
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(wave.x, wave.y)
        ctx.lineTo(wave.x + Math.cos(wave.angle) * wave.length, wave.y + Math.sin(wave.angle) * wave.length)
        ctx.stroke()
      })
    }

    const drawGrid = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      const gridSize = 80
      const perspective = 0.002

      ctx.strokeStyle = "rgba(79, 140, 255, 0.05)"
      ctx.lineWidth = 1

      for (let y = 0; y < height + gridSize; y += gridSize) {
        const offsetY = (y + gridOffsetRef.current) % (height + gridSize)
        const perspectiveFactor = 1 + (offsetY / height) * perspective * 100

        ctx.beginPath()
        ctx.moveTo(0, offsetY)
        ctx.lineTo(width, offsetY)
        ctx.globalAlpha = 0.05 + (offsetY / height) * 0.03
        ctx.stroke()
      }

      ctx.globalAlpha = 0.04
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }

      ctx.globalAlpha = 1
    }

    const drawNodes = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      const nodes = nodesRef.current
      const mouse = mouseRef.current

      nodes.forEach((node, i) => {
        // Update position
        node.x += node.vx
        node.y += node.vy

        // Wrap around
        if (node.x < 0) node.x = width
        if (node.x > width) node.x = 0
        if (node.y < 0) node.y = height
        if (node.y > height) node.y = 0

        // Fade in/out
        if (Math.random() < 0.008) {
          node.targetOpacity = Math.random() * 0.8 + 0.3
        }
        node.opacity += (node.targetOpacity - node.opacity) * 0.02

        const dx = (mouse.x - width / 2) * 0.005
        const dy = (mouse.y - height / 2) * 0.005

        // Draw node with glow
        const nodeX = node.x + dx * ((i % 3) + 1)
        const nodeY = node.y + dy * ((i % 3) + 1)

        // Glow
        const glowGradient = ctx.createRadialGradient(nodeX, nodeY, 0, nodeX, nodeY, node.size * 3)
        glowGradient.addColorStop(0, `rgba(79, 140, 255, ${node.opacity * 0.5})`)
        glowGradient.addColorStop(1, `rgba(79, 140, 255, 0)`)
        ctx.fillStyle = glowGradient
        ctx.beginPath()
        ctx.arc(nodeX, nodeY, node.size * 3, 0, Math.PI * 2)
        ctx.fill()

        // Core
        ctx.beginPath()
        ctx.arc(nodeX, nodeY, node.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(79, 140, 255, ${node.opacity})`
        ctx.fill()

        nodes.forEach((other, j) => {
          if (i >= j) return
          const dist = Math.hypot(node.x - other.x, node.y - other.y)
          if (dist < 180) {
            ctx.beginPath()
            ctx.moveTo(nodeX, nodeY)
            const otherX = other.x + dx * ((j % 3) + 1)
            const otherY = other.y + dy * ((j % 3) + 1)
            ctx.lineTo(otherX, otherY)
            ctx.strokeStyle = `rgba(122, 92, 255, ${(1 - dist / 180) * 0.2 * node.opacity})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        })
      })
    }

    const animate = () => {
      if (!ctx || !canvas) return

      timeRef.current += 16

      ctx.fillStyle = "#050608"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw all layers
      drawGradientLayer(ctx, canvas.width, canvas.height, timeRef.current)
      drawEnergyWaves(ctx, canvas.width, canvas.height)

      gridOffsetRef.current += 0.2
      drawGrid(ctx, canvas.width, canvas.height)
      drawNodes(ctx, canvas.width, canvas.height)

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("mousemove", handleMouseMove)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [initNodes, initWaves])

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" style={{ background: "#050608" }} />
}
