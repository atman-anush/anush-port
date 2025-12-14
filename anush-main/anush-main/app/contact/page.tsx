"use client"

import { useEffect, useRef } from "react"
import { Mail, Phone, Github, Linkedin, Instagram, ExternalLink } from "lucide-react"
import { AnimatedBackground } from "@/components/animated-background"
import { CinematicFrame } from "@/components/cinematic-frame"
import { ScrollGlobe } from "@/components/scroll-globe"
import { Navigation } from "@/components/navigation"
import { PageTransition } from "@/components/page-transition"
import { GSAPProvider, useGSAP } from "@/components/gsap-provider"

function ContactContent() {
  const { isReady, gsap, ScrollTrigger } = useGSAP()
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([])
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isReady || !gsap) return

    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.3 },
      )
    }

    gsap.fromTo(
      cardsRef.current.filter(Boolean),
      {
        opacity: 0,
        y: 40,
        scale: 0.95,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.2)",
        delay: 0.5,
      },
    )
  }, [isReady, gsap])

  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: "anushkhannan.k@gmail.com",
      href: "mailto:anushkhannan.k@gmail.com",
      color: "#4F8CFF",
    },
    {
      icon: Phone,
      label: "Mobile",
      value: "+91 8940219176",
      href: "tel:+918940219176",
      color: "#4F8CFF",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "atman-anush",
      href: "https://github.com/atman-anush",
      color: "#E6EAF2",
      external: true,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "ANUSH KHANNAN K",
      href: "https://www.linkedin.com/in/anush-khannan-812880380",
      color: "#0A66C2",
      external: true,
    },
    {
      icon: Instagram,
      label: "Studio Instagram",
      value: "@bytebloom.studios",
      href: "https://www.instagram.com/bytebloom.studios",
      color: "#E4405F",
      external: true,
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
          <div className="max-w-4xl mx-auto">
            <div ref={headerRef} className="text-center mb-16 opacity-0">
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-sweep mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {"Let's"} <span className="text-gradient">Connect</span>
              </h1>
              <p className="text-[#A9B0C2] text-lg max-w-xl mx-auto">
                {"Have a project in mind or just want to say hello? I'd love to hear from you."}
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-[#4F8CFF] to-[#7A5CFF] mx-auto rounded-full mt-6" />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {contacts.map((contact, index) => (
                <a
                  key={contact.label}
                  ref={(el) => {
                    cardsRef.current[index] = el
                  }}
                  href={contact.href}
                  target={contact.external ? "_blank" : undefined}
                  rel={contact.external ? "noopener noreferrer" : undefined}
                  className="glossy-card group glass-card p-6 flex flex-col items-center text-center hover:bg-white/[0.06] transition-all duration-300 hover:scale-[1.05] hover:-translate-y-2 opacity-0"
                >
                  <div
                    className="p-4 rounded-2xl mb-4 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${contact.color}15`,
                      boxShadow: `0 0 0 0 ${contact.color}00`,
                    }}
                  >
                    <contact.icon className="w-6 h-6 transition-colors duration-300" style={{ color: contact.color }} />
                  </div>

                  <span className="text-sm text-[#A9B0C2] mb-1">{contact.label}</span>
                  <span className="text-[#E6EAF2] font-medium flex items-center gap-2">
                    {contact.value}
                    {contact.external && (
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-16 text-center">
              <div className="glass-card p-8 inline-block">
                <p className="text-[#A9B0C2] mb-4">Prefer a quick conversation?</p>
                <a
                  href="mailto:anushkhannan.k@gmail.com?subject=Hello from your portfolio"
                  className="btn-glow inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#7A5CFF] text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#4F8CFF]/40"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send an Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
    </main>
  )
}

export default function ContactPage() {
  return (
    <GSAPProvider>
      <ContactContent />
    </GSAPProvider>
  )
}
