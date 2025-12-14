"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"
import { AnimatedBackground } from "@/components/animated-background"
import { CinematicFrame } from "@/components/cinematic-frame"
import { ScrollGlobe } from "@/components/scroll-globe"
import { Navigation } from "@/components/navigation"
import { PageTransition } from "@/components/page-transition"
import { GSAPProvider, useGSAP } from "@/components/gsap-provider"
import { InteractiveImage } from "@/components/interactive-image"
import { MagneticButton } from "@/components/magnetic-button"
import { ScrambleText } from "@/components/scramble-text"

function HomeContent() {
  const { isReady, gsap } = useGSAP()
  const heroRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLHeadingElement>(null)
  const degreeRef = useRef<HTMLParagraphElement>(null)
  const collegeRef = useRef<HTMLParagraphElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isReady || !gsap) return

    const tl = gsap.timeline({ delay: 0.5 })

    tl.fromTo(
      nameRef.current,
      { opacity: 0, y: 80, filter: "blur(15px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.2,
        ease: "power3.out",
      },
    )

      .fromTo(
        degreeRef.current,
        { opacity: 0, y: 40, filter: "blur(10px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.9, ease: "power2.out" },
        "-=0.6",
      )

      .fromTo(
        collegeRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        "-=0.5",
      )

      .fromTo(
        taglineRef.current,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        "-=0.4",
      )

      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 40, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: "back.out(1.7)",
        },
        "-=0.3",
      )

      .fromTo(
        imageRef.current,
        {
          opacity: 0,
          scale: 0.85,
          rotateY: -20,
          rotateX: 8,
        },
        {
          opacity: 1,
          scale: 1,
          rotateY: 0,
          rotateX: 0,
          duration: 1.4,
          ease: "power3.out",
        },
        "-=1.2",
      )

    // Floating animation
    gsap.to(imageRef.current, {
      y: -15,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    })

    // 3D tilt on mouse move
    const handleMouseMove = (e: MouseEvent) => {
      if (!imageRef.current) return

      const rect = imageRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2

      gsap.to(imageRef.current, {
        rotateY: x / 25,
        rotateX: -y / 25,
        duration: 0.5,
        ease: "power2.out",
      })
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [isReady, gsap])

  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <CinematicFrame />
      <ScrollGlobe />
      <Navigation />

      <PageTransition>
        <section
          ref={heroRef}
          className="relative min-h-screen flex items-center justify-center px-6 pt-32 pb-20"
          style={{ perspective: "1400px" }}
        >
          <div className="max-w-7xl w-full mx-auto grid lg:grid-cols-[45fr_55fr] gap-12 lg:gap-16 items-center">
            <div className="space-y-6 lg:space-y-8 text-center lg:text-left order-2 lg:order-1">
              <div className="space-y-4">
                <h1
                  ref={nameRef}
                  className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-widest text-sweep opacity-0"
                  style={{
                    fontFamily: "var(--font-display)",
                  }}
                >
                  <ScrambleText text={`ANUSH\u00A0\u00A0KHANNAN\u00A0\u00A0K`} />
                </h1>

                <p ref={degreeRef} className="text-lg sm:text-xl text-[#4F8CFF] font-semibold opacity-0">
                  B.Tech CSBS (Computer Science and Business Systems)
                </p>

                <p ref={collegeRef} className="text-base sm:text-lg text-[#A9B0C2] opacity-0">
                  S.A. Engineering College
                </p>
              </div>

              <p
                ref={taglineRef}
                className="text-lg sm:text-xl text-[#E6EAF2] max-w-lg mx-auto lg:mx-0 leading-relaxed opacity-0"
              >
                Building clean, scalable, and intelligent digital products.
              </p>

              <div
                ref={ctaRef}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4 opacity-0"
              >
                <MagneticButton>
                  <Link
                    href="/projects"
                    className="btn-glow group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#4F8CFF] text-[#050608] font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#4F8CFF]/40"
                  >
                    <span>View Projects</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </MagneticButton>

                <MagneticButton>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl glass text-[#E6EAF2] font-semibold transition-all duration-300 hover:bg-white/15 hover:scale-105"
                  >
                    Get in Touch
                  </Link>
                </MagneticButton>
              </div>

              {/* Social Links */}
              <div className="flex items-center justify-center lg:justify-start gap-3 pt-4">
                <MagneticButton strength={0.3}>
                  <a
                    href="https://github.com/atman-anush"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl glass text-[#A9B0C2] hover:text-[#4F8CFF] hover:bg-[#4F8CFF]/10 hover:scale-110 transition-all duration-300 block"
                    aria-label="GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </MagneticButton>
                <MagneticButton strength={0.3}>
                  <a
                    href="https://www.linkedin.com/in/anush-khannan-812880380"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl glass text-[#A9B0C2] hover:text-[#4F8CFF] hover:bg-[#4F8CFF]/10 hover:scale-110 transition-all duration-300 block"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </MagneticButton>
                <MagneticButton strength={0.3}>
                  <a
                    href="mailto:anushkhannan.k@gmail.com"
                    className="p-3 rounded-xl glass text-[#A9B0C2] hover:text-[#4F8CFF] hover:bg-[#4F8CFF]/10 hover:scale-110 transition-all duration-300 block"
                    aria-label="Email"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </MagneticButton>
              </div>
            </div>

            <div
              ref={imageRef}
              className="relative order-1 lg:order-2 flex justify-center lg:justify-end opacity-0"
              style={{
                transformStyle: "preserve-3d",
                perspective: "1200px",
              }}
            >
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[480px] lg:h-[480px]">
                {/* Ambient glow */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#4F8CFF]/30 to-[#7A5CFF]/30 blur-3xl animate-pulse" />

                {/* Interactive image with wave/spin effects */}
                <InteractiveImage
                  src="/images/img-20251017-wa0043-281-29.jpg"
                  alt="ANUSH KHANNAN K"
                  className="w-full h-full"
                  priority
                />
              </div>
            </div>
          </div>
        </section>
      </PageTransition>
    </main>
  )
}

export default function HomePage() {
  return (
    <GSAPProvider>
      <HomeContent />
    </GSAPProvider>
  )
}
