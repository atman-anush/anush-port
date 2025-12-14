"use client"

import { useEffect, useRef } from "react"
import { ExternalLink, Instagram, Globe, Sparkles, Target, Flag, Users } from "lucide-react"
import { AnimatedBackground } from "@/components/animated-background"
import { CinematicFrame } from "@/components/cinematic-frame"
import { ScrollGlobe } from "@/components/scroll-globe"
import { Navigation } from "@/components/navigation"
import { PageTransition } from "@/components/page-transition"
import { GSAPProvider, useGSAP } from "@/components/gsap-provider"

function StudioContent() {
  const { isReady, gsap, ScrollTrigger } = useGSAP()
  const sectionsRef = useRef<(HTMLDivElement | null)[]>([])
  const logoRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isReady || !gsap || !ScrollTrigger) return

    if (logoRef.current) {
      gsap.to(logoRef.current, {
        boxShadow: "0 0 60px rgba(79, 140, 255, 0.4), 0 0 120px rgba(122, 92, 255, 0.2)",
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })
    }

    sectionsRef.current.forEach((section, index) => {
      if (!section) return

      gsap.fromTo(
        section,
        {
          opacity: 0,
          x: index % 2 === 0 ? -60 : 60,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill())
    }
  }, [isReady, gsap, ScrollTrigger])

  const sections = [
    {
      icon: Sparkles,
      title: "Introduction",
      content: `Byte Bloom Studio is a creative technology studio focused on building innovative digital products 
      that blend cutting-edge technology with thoughtful design. We create solutions that matter, 
      products that inspire, and experiences that last.`,
    },
    {
      icon: Target,
      title: "Vision",
      content: `To become a leading force in the digital product space, known for creating innovative solutions 
      that push the boundaries of what's possible. We envision a world where technology enhances human 
      potential and creates meaningful connections.`,
    },
    {
      icon: Flag,
      title: "Mission",
      content: `To design and develop digital products that solve real problems, create value for users, 
      and drive positive change. We are committed to excellence, innovation, and delivering 
      experiences that exceed expectations.`,
    },
    {
      icon: Users,
      title: "Your Role",
      content: `At Byte Bloom Studio, every collaborator, partner, and user plays a vital role in our journey. 
      Whether you're a fellow creator, a potential client, or someone who believes in our vision, 
      there's a place for you in our story.`,
    },
  ]

  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <CinematicFrame />
      <ScrollGlobe />
      <Navigation />

      <PageTransition>
        <div className="relative pt-32 pb-20 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <div
                ref={logoRef}
                className="inline-flex items-center justify-center w-24 h-24 rounded-3xl glass mb-8 transition-all"
                style={{
                  boxShadow: "0 0 40px rgba(79, 140, 255, 0.3), 0 0 80px rgba(122, 92, 255, 0.15)",
                }}
              >
                <span className="text-4xl font-bold text-gradient">BB</span>
              </div>

              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-sweep mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Byte Bloom <span className="text-gradient">Studio</span>
              </h1>
              <p className="text-[#A9B0C2] text-lg max-w-2xl mx-auto mb-8">Where ideas bloom into digital reality</p>
              <div className="w-24 h-1 bg-gradient-to-r from-[#4F8CFF] to-[#7A5CFF] mx-auto rounded-full" />
            </div>

            <div className="space-y-8 mb-16">
              {sections.map((section, index) => (
                <div
                  key={section.title}
                  ref={(el) => {
                    sectionsRef.current[index] = el
                  }}
                  className="glossy-card glass-card p-8 hover:bg-white/[0.06] hover:scale-[1.01] transition-all duration-500"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-[#4F8CFF]/20 to-[#7A5CFF]/20 text-[#4F8CFF]">
                      <section.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-[#E6EAF2] mb-3">{section.title}</h2>
                      <p className="text-[#A9B0C2] leading-relaxed">{section.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              ref={(el) => {
                sectionsRef.current[sections.length] = el
              }}
              className="glass-card p-8 text-center"
            >
              <h2 className="text-2xl font-bold text-[#E6EAF2] mb-6">Connect with Us</h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="https://bytebloomstudio.vly.site/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow group inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#7A5CFF] text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#4F8CFF]/40 w-full sm:w-auto justify-center"
                >
                  <Globe className="w-5 h-5" />
                  <span>Visit Website</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href="https://www.instagram.com/bytebloom.studios"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 px-6 py-4 rounded-xl glass text-[#E6EAF2] font-semibold transition-all duration-300 hover:bg-white/10 hover:scale-105 w-full sm:w-auto justify-center"
                >
                  <Instagram className="w-5 h-5" />
                  <span>Follow on Instagram</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
    </main>
  )
}

export default function StudioPage() {
  return (
    <GSAPProvider>
      <StudioContent />
    </GSAPProvider>
  )
}
