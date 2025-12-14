"use client"

import { useEffect, useRef, useState } from "react"

interface ScrambleTextProps {
    text: string
    className?: string
    hover?: boolean
}

export function ScrambleText({ text, className = "", hover = true }: ScrambleTextProps) {
    const [displayText, setDisplayText] = useState(text)
    const intervalRef = useRef<NodeJS.Timeout | null>(null)
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+"

    const scramble = () => {
        let iteration = 0
        clearInterval(intervalRef.current!)

        intervalRef.current = setInterval(() => {
            setDisplayText((prev) =>
                prev
                    .split("")
                    .map((letter, index) => {
                        const originalChar = text[index]
                        if (index < iteration) {
                            return originalChar
                        }
                        if (originalChar === " " || originalChar === "\u00A0") {
                            return originalChar
                        }
                        return chars[Math.floor(Math.random() * chars.length)]
                    })
                    .join(""),
            )

            if (iteration >= text.length) {
                clearInterval(intervalRef.current!)
            }

            iteration += 1 / 3
        }, 30)
    }

    useEffect(() => {
        // Initial scramble on mount
        scramble()
        return () => clearInterval(intervalRef.current!)
    }, [text])

    return (
        <span
            className={`inline-block cursor-default whitespace-pre ${className}`}
            onMouseEnter={() => hover && scramble()}
        >
            {displayText}
        </span>
    )
}
