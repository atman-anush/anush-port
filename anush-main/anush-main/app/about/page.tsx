"use client"

import { useEffect, useRef } from "react"
import { Lightbulb, Target, Compass, BookOpen, Code2, Bot, Palette, Wrench, Rocket } from "lucide-react"
import { AnimatedBackground } from "@/components/animated-background"
import { CinematicFrame } from "@/components/cinematic-frame"
import { ScrollGlobe } from "@/components/scroll-globe"
import { Navigation } from "@/components/navigation"
import { PageTransition } from "@/components/page-transition"
import { GSAPProvider, useGSAP } from "@/components/gsap-provider"
import { InteractiveImage } from "@/components/interactive-image"

function AboutContent() {
  const { isReady, gsap, ScrollTrigger } = useGSAP()
  const sectionsRef = useRef<(HTMLDivElement | null)[]>([])
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isReady || !gsap || !ScrollTrigger) return

    sectionsRef.current.forEach((section, index) => {
      if (!section) return

      gsap.fromTo(
        section,
        {
          opacity: 0,
          y: 60,
          rotateX: 5,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 50%",
            toggleActions: "play none none reverse",
          },
        },
      )
    })

    if (imageRef.current) {
      gsap.to(imageRef.current, {
        y: -15,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill())
    }
  }, [isReady, gsap, ScrollTrigger])

  const sections = [
    {
      icon: BookOpen,
      title: "About Me",
      content: `I am a passionate product builder and founder focused on creating intelligent digital solutions. 
      Currently pursuing B.Tech in Computer Science and Business Systems at S.A. Engineering College, 
      I combine technical expertise with business acumen to build products that matter.`,
    },
    {
      icon: Compass,
      title: "Philosophy",
      content: `I believe in building products that are not just functional, but meaningful. 
      Every line of code should serve a purpose, every design decision should enhance user experience, 
      and every product should solve real problems for real people.`,
    },
    {
      icon: Target,
      title: "My Mission",
      content: `To democratize technology by creating accessible, scalable, and intelligent digital products 
      that empower individuals and businesses to achieve their full potential. I strive to bridge the gap 
      between complex technology and everyday users.`,
    },
    {
      icon: Lightbulb,
      title: "My Vision",
      content: `To establish a global presence in the tech industry by building innovative products that 
      redefine user experiences. I envision a future where technology seamlessly integrates into daily life, 
      making it simpler, smarter, and more connected.`,
    },
  ]

  const skillCategories = [
    {
      icon: Code2,
      title: "Development & Programming",
      skills: ["HTML", "CSS", "JavaScript", "Python", "Full-Stack Development"],
      color: "#4F8CFF",
    },
    {
      icon: Bot,
      title: "AI & Automation",
      skills: ["AI Concepts", "Prompt Engineering", "AI Automation", "Chatbot Integration"],
      color: "#7A5CFF",
    },
    {
      icon: Palette,
      title: "UI / UX & Creative",
      skills: ["UI / UX Design", "Figma", "Framer", "Miro", "Prototyping"],
      color: "#4F8CFF",
    },
    {
      icon: Wrench,
      title: "Tools & Productivity",
      skills: ["VS Code", "GitHub", "Google Sheets", "Microsoft Excel", "PowerPoint"],
      color: "#7A5CFF",
    },
    {
      icon: Rocket,
      title: "Startup & Product Skills",
      skills: ["Product Thinking", "Business Workflow Design", "System Design (Basics)", "Startup Building Mindset"],
      color: "#4F8CFF",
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
                About <span className="text-gradient">Me</span>
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-[#4F8CFF] to-[#7A5CFF] mx-auto rounded-full" />
            </div>

            <div
              ref={(el) => {
                sectionsRef.current[0] = el
              }}
              className="glossy-card glass-card p-8 mb-12 grid lg:grid-cols-2 gap-8 items-center"
              style={{ perspective: "1000px" }}
            >
              <div ref={imageRef} className="relative mx-auto lg:mx-0">
                <div className="relative w-64 h-64 sm:w-80 sm:h-80">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#4F8CFF]/30 to-[#7A5CFF]/30 blur-2xl" />
                  <InteractiveImage
                    src="/images/1765376203496-3.jpg"
                    alt="ANUSH KHANNAN K"
                    className="w-full h-full rounded-2xl"
                  />
                </div>
              </div>

              <div className="text-center lg:text-left">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#E6EAF2] mb-4">ANUSH&nbsp;&nbsp;KHANNAN&nbsp;&nbsp;K</h2>
                <p className="text-[#4F8CFF] font-semibold mb-2">Founder & Product Builder</p>
                <p className="text-[#A9B0C2] leading-relaxed">
                  B.Tech CSBS (Computer Science and Business Systems) at S.A. Engineering College. Passionate about
                  building clean, scalable, and intelligent digital products that make a difference.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-16">
              {sections.map((section, index) => (
                <div
                  key={section.title}
                  ref={(el) => {
                    sectionsRef.current[index + 1] = el
                  }}
                  className="glossy-card glass-card p-8 group hover:bg-white/[0.06] hover:scale-[1.02] transition-all duration-500"
                  style={{ perspective: "1000px" }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-[#4F8CFF]/10 text-[#4F8CFF] group-hover:scale-110 transition-transform duration-300">
                      <section.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-[#E6EAF2] mb-3">{section.title}</h3>
                      <p className="text-[#A9B0C2] leading-relaxed">{section.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              ref={(el) => {
                sectionsRef.current[sections.length + 1] = el
              }}
            >
              <div className="text-center mb-12">
                <h2
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-sweep mb-4"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Skills & <span className="text-gradient">Expertise</span>
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-[#4F8CFF] to-[#7A5CFF] mx-auto rounded-full" />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {skillCategories.map((category, index) => (
                  <div
                    key={category.title}
                    ref={(el) => {
                      sectionsRef.current[sections.length + 2 + index] = el
                    }}
                    className="skill-category glossy-card glass-card p-6 hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="p-3 rounded-xl text-white"
                        style={{ backgroundColor: `${category.color}20`, color: category.color }}
                      >
                        <category.icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-[#E6EAF2]">{category.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span key={skill} className="skill-badge">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
    </main>
  )
}

export default function AboutPage() {
  return (
    <GSAPProvider>
      <AboutContent />
    </GSAPProvider>
  )
}
