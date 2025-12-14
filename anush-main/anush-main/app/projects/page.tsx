"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { Sparkles, Users, Music, MessageSquare, Globe, Zap, Rocket, Target, Eye, Flag } from "lucide-react"
import { AnimatedBackground } from "@/components/animated-background"
import { CinematicFrame } from "@/components/cinematic-frame"
import { ScrollGlobe } from "@/components/scroll-globe"
import { Navigation } from "@/components/navigation"
import { PageTransition } from "@/components/page-transition"
import { GSAPProvider, useGSAP } from "@/components/gsap-provider"

function ProjectsContent() {
  const { isReady, gsap, ScrollTrigger } = useGSAP()
  const projectsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (!isReady || !gsap || !ScrollTrigger) return

    projectsRef.current.forEach((project, index) => {
      if (!project) return

      gsap.fromTo(
        project,
        {
          opacity: 0,
          y: 80,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: project,
            start: "top 85%",
            end: "top 50%",
            toggleActions: "play none none reverse",
          },
        },
      )

      const children = project.querySelectorAll(".stagger-item")
      gsap.fromTo(
        children,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: project,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        },
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill())
    }
  }, [isReady, gsap, ScrollTrigger])

  const projects = [
    {
      title: "UNDERRATED",
      subtitle: "Social Music Streaming Platform",
      status: "Prototype",
      image: "/images/img-20251213-wa0009.jpg",
      color: "#4F8CFF",
      sections: [
        {
          icon: Eye,
          title: "Overview",
          content:
            "A revolutionary music streaming platform that rewards listeners and empowers independent artists. UNDERRATED combines social features with an innovative scoring system.",
        },
        {
          icon: Target,
          title: "Vision",
          content:
            "To create a music ecosystem where every listener matters and every artist has a fair chance to be discovered, regardless of their label or follower count.",
        },
        {
          icon: Flag,
          title: "Mission",
          content:
            "Democratizing music discovery by giving power back to the listeners and providing independent artists with tools to reach their audience.",
        },
      ],
      features: [
        { icon: Sparkles, text: "Engagement-based scoring system" },
        { icon: Users, text: "Social listening and sharing" },
        { icon: Music, text: "Discovery-focused design" },
        { icon: Zap, text: "Live artist sessions" },
      ],
      roadmap: ["Beta launch", "Artist dashboard", "Premium features", "Mobile apps"],
    },
    {
      title: "PERSONA",
      subtitle: "AI Companion Platform",
      status: "Prototype",
      image: "/images/img-20251213-wa0010.jpg",
      color: "#7A5CFF",
      sections: [
        {
          icon: Eye,
          title: "Overview",
          content:
            "An immersive AI companion platform featuring customizable personas for learning, motivation, and creative collaboration. Built with multi-language support and adaptive personality systems.",
        },
        {
          icon: Target,
          title: "Vision",
          content:
            "To make AI companionship accessible and meaningful, creating personalized experiences that adapt to individual needs and cultural contexts.",
        },
        {
          icon: Flag,
          title: "Mission",
          content:
            "Building the next generation of AI interaction through persona-based systems that understand, adapt, and grow with their users.",
        },
      ],
      features: [
        { icon: MessageSquare, text: "Persona-based AI interactions" },
        { icon: Globe, text: "Multi-language support (English/Tamil)" },
        { icon: Sparkles, text: "Immersive UI/UX concept" },
        { icon: Rocket, text: "Adaptive personality systems" },
      ],
      roadmap: ["Voice integration", "Avatar customization", "Learning modules", "Community features"],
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
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-sweep mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Featured <span className="text-gradient">Projects</span>
              </h1>
              <p className="text-[#A9B0C2] text-lg max-w-2xl mx-auto">
                Innovative digital products designed to solve real problems and create meaningful experiences.
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-[#4F8CFF] to-[#7A5CFF] mx-auto rounded-full mt-6" />
            </div>

            <div className="space-y-20">
              {projects.map((project, index) => (
                <div
                  key={project.title}
                  ref={(el) => {
                    projectsRef.current[index] = el
                  }}
                  className="glossy-card glass-card p-8 lg:p-12"
                  style={{ perspective: "1000px" }}
                >
                  <div className="flex flex-col lg:flex-row gap-8 mb-10">
                    <div className="relative w-full lg:w-1/2 stagger-item">
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden glass">
                        <Image
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          fill
                          className="object-cover object-top"
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background: `linear-gradient(180deg, transparent 50%, ${project.color}20 100%)`,
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
                      </div>
                      <div
                        className="absolute top-4 right-4 px-4 py-1.5 rounded-full text-sm font-medium"
                        style={{
                          background: `${project.color}20`,
                          color: project.color,
                          border: `1px solid ${project.color}40`,
                        }}
                      >
                        {project.status}
                      </div>
                    </div>

                    <div className="lg:w-1/2 stagger-item">
                      <h2 className="text-3xl lg:text-4xl font-bold mb-2" style={{ color: project.color }}>
                        {project.title}
                      </h2>
                      <p className="text-[#A9B0C2] text-lg mb-6">{project.subtitle}</p>

                      <div className="space-y-4">
                        {project.sections.map((section) => (
                          <div key={section.title} className="stagger-item">
                            <div className="flex items-center gap-2 mb-1">
                              <section.icon className="w-4 h-4" style={{ color: project.color }} />
                              <h3 className="text-[#E6EAF2] font-semibold">{section.title}</h3>
                            </div>
                            <p className="text-[#A9B0C2] text-sm leading-relaxed pl-6">{section.content}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mb-8 stagger-item">
                    <h3 className="text-lg font-semibold text-[#E6EAF2] mb-4">{"What's New"}</h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {project.features.map((feature, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors stagger-item"
                        >
                          <feature.icon className="w-5 h-5 flex-shrink-0" style={{ color: project.color }} />
                          <span className="text-[#A9B0C2] text-sm">{feature.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="stagger-item">
                    <h3 className="text-lg font-semibold text-[#E6EAF2] mb-4">Future Roadmap</h3>
                    <div className="flex flex-wrap gap-3">
                      {project.roadmap.map((item, i) => (
                        <div key={i} className="relative flex items-center gap-2 stagger-item">
                          <div className="w-2 h-2 rounded-full" style={{ background: project.color }} />
                          <span className="text-[#A9B0C2] text-sm">{item}</span>
                          {i < project.roadmap.length - 1 && (
                            <div className="hidden sm:block w-8 h-px bg-white/10 ml-2" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageTransition>
    </main>
  )
}

export default function ProjectsPage() {
  return (
    <GSAPProvider>
      <ProjectsContent />
    </GSAPProvider>
  )
}
