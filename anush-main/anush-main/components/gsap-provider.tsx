"use client"

import type React from "react"

import { useEffect, createContext, useContext, useState } from "react"

interface GSAPContextType {
  isReady: boolean
  gsap: typeof window.gsap | null
  ScrollTrigger: typeof window.ScrollTrigger | null
}

const GSAPContext = createContext<GSAPContextType>({
  isReady: false,
  gsap: null,
  ScrollTrigger: null,
})

export const useGSAP = () => useContext(GSAPContext)

declare global {
  interface Window {
    gsap: any
    ScrollTrigger: any
  }
}

export function GSAPProvider({ children }: { children: React.ReactNode }) {
  const [context, setContext] = useState<GSAPContextType>({
    isReady: false,
    gsap: null,
    ScrollTrigger: null,
  })

  useEffect(() => {
    const loadGSAP = async () => {
      // Load GSAP from CDN
      const gsapScript = document.createElement("script")
      gsapScript.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"
      gsapScript.async = true

      const scrollTriggerScript = document.createElement("script")
      scrollTriggerScript.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"
      scrollTriggerScript.async = true

      document.head.appendChild(gsapScript)

      gsapScript.onload = () => {
        document.head.appendChild(scrollTriggerScript)

        scrollTriggerScript.onload = () => {
          window.gsap.registerPlugin(window.ScrollTrigger)
          setContext({
            isReady: true,
            gsap: window.gsap,
            ScrollTrigger: window.ScrollTrigger,
          })
        }
      }
    }

    loadGSAP()
  }, [])

  return <GSAPContext.Provider value={context}>{children}</GSAPContext.Provider>
}
