"use client"

import { useRef, useState, useEffect } from "react"
import { useGSAP } from "@/components/gsap-provider"

interface MagneticButtonProps {
    children: React.ReactNode
    className?: string
    strength?: number // How far it moves (default: 0.5)
}

export function MagneticButton({ children, className = "", strength = 0.5 }: MagneticButtonProps) {
    const { gsap } = useGSAP()
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!gsap || !ref.current) return

        const element = ref.current
        const xTo = gsap.quickTo(element, "x", { duration: 1, ease: "elastic.out(1, 0.3)" })
        const yTo = gsap.quickTo(element, "y", { duration: 1, ease: "elastic.out(1, 0.3)" })

        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e
            const { height, width, left, top } = element.getBoundingClientRect()
            const x = clientX - (left + width / 2)
            const y = clientY - (top + height / 2)

            xTo(x * strength)
            yTo(y * strength)
        }

        const handleMouseLeave = () => {
            xTo(0)
            yTo(0)
        }

        element.addEventListener("mousemove", handleMouseMove)
        element.addEventListener("mouseleave", handleMouseLeave)

        return () => {
            element.removeEventListener("mousemove", handleMouseMove)
            element.removeEventListener("mouseleave", handleMouseLeave)
        }
    }, [gsap, strength])

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    )
}
