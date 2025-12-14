"use client"

import { useEffect, useState } from "react"
import { useGSAP } from "./gsap-provider"

export function BackgroundClock() {
    const [time, setTime] = useState<Date | null>(null)
    const { isReady } = useGSAP()

    useEffect(() => {
        // Set initial time to avoid hydration mismatch
        setTime(new Date())

        const timer = setInterval(() => {
            setTime(new Date())
        }, 1000)

        return () => clearInterval(timer)
    }, [])

    if (!time) return null

    // Calculate IST (Indian Standard Time)
    // IST is UTC + 5 hours 30 minutes
    const utc = time.getTime() + time.getTimezoneOffset() * 60000
    const istTime = new Date(utc + 3600000 * 5.5)

    const seconds = istTime.getSeconds()
    const minutes = istTime.getMinutes()
    const hours = istTime.getHours() % 12

    // Angles
    const secondAngle = seconds * 6
    const minuteAngle = minutes * 6 + seconds * 0.1
    const hourAngle = hours * 30 + minutes * 0.5

    return (
        <div
            className="fixed top-1/2 right-[-10%] md:right-[-5%] -translate-y-1/2 pointer-events-none -z-30 opacity-10 hidden sm:block mix-blend-screen"
            style={{
                width: "75vh",
                height: "75vh",
                maxHeight: "800px",
                maxWidth: "800px",
            }}
        >
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#4F8CFF]">
                {/* Clock Face Lines */}
                {Array.from({ length: 60 }).map((_, i) => {
                    const isHour = i % 5 === 0
                    const angle = i * 6
                    const length = isHour ? 8 : 4
                    const width = isHour ? 1 : 0.5

                    return (
                        <line
                            key={i}
                            x1="50"
                            y1="10"
                            x2="50"
                            y2={10 + length}
                            stroke="currentColor"
                            strokeWidth={width}
                            transform={`rotate(${angle} 50 50)`}
                            opacity={isHour ? 0.8 : 0.4}
                        />
                    )
                })}

                {/* Hour Hand */}
                <line
                    x1="50"
                    y1="50"
                    x2="50"
                    y2="25"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    transform={`rotate(${hourAngle} 50 50)`}
                />

                {/* Minute Hand */}
                <line
                    x1="50"
                    y1="50"
                    x2="50"
                    y2="15"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    transform={`rotate(${minuteAngle} 50 50)`}
                />

                {/* Second Hand */}
                <line
                    x1="50"
                    y1="50"
                    x2="50"
                    y2="10"
                    stroke="#7A5CFF"
                    strokeWidth="0.5"
                    strokeLinecap="round"
                    transform={`rotate(${secondAngle} 50 50)`}
                />

                {/* Center Dot */}
                <circle cx="50" cy="50" r="1.5" fill="currentColor" />
            </svg>
        </div>
    )
}
