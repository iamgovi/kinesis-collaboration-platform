"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface Section {
  id: string
  title: string
  description: string
  cta?: {
    text: string
    href: string
  }
  icon?: React.ReactNode
}

const sections: Section[] = [
  {
    id: "join",
    title: "A Trusted Network, Just for You.",
    description:
      "Sign up in seconds using your university email. Kinesis verifies every member, creating a secure and exclusive space for collaboration.",
    cta: { text: "Register with your University Email", href: "/register" },
    icon: (
      <svg className="w-24 h-24 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4m7 0a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    id: "profile",
    title: "Showcase What You Do Best.",
    description:
      "Create a detailed profile that highlights your expertise. Add skills as clear, searchable tags so others can find you for the right opportunities.",
    icon: (
      <svg className="w-24 h-24 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
      </svg>
    ),
  },
  {
    id: "discover",
    title: "Explore Ideas and Opportunities.",
    description:
      "Scroll through a dynamic feed of projects posted by fellow students. Our smart filters help you find opportunities that perfectly match your skills and interests.",
    icon: (
      <svg className="w-24 h-24 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
    ),
  },
  {
    id: "create",
    title: "Have an Idea? Create a Project.",
    description:
      "Don't wait for opportunities—create them. Use our simple form to post your own project, specify the skills you're looking for, and start building your team.",
    cta: { text: "Create Your First Project", href: "/projects/create" },
    icon: (
      <svg className="w-24 h-24 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
      </svg>
    ),
  },
  {
    id: "collaborate",
    title: "Assemble Your Team and Get to Work.",
    description:
      "Manage join requests and build your ideal team. Once assembled, you can start collaborating to turn your vision into a reality.",
    icon: (
      <svg className="w-24 h-24 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 4.354a4 4 0 110 5.292M15 12H9m6 0a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
  {
    id: "mentor",
    title: "Get Guidance from the Best.",
    description:
      "Feeling stuck? Browse our directory of verified mentors—from senior students to professors—and request their guidance to help your project succeed.",
    cta: { text: "Browse Mentors", href: "/mentors" },
    icon: (
      <svg className="w-24 h-24 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 6.253v13m0-13C6.5 6.253 2 10.998 2 17.25c0 5.079 3.855 9.26 8.75 9.589m0-13c5.5 0 10 4.745 10 10.25 0 5.079-3.855 9.26-8.75 9.589"
        />
      </svg>
    ),
  },
]

export function ScrollytellingHero() {
  const [activeSection, setActiveSection] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return

      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight
      const sectionHeight = windowHeight

      // Calculate which section should be active based on scroll position
      const newActiveSection = Math.floor(scrollPosition / sectionHeight)
      setActiveSection(Math.min(newActiveSection, sections.length - 1))
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div ref={containerRef} className="relative">
      {sections.map((section, index) => (
        <section
          key={section.id}
          className={`min-h-screen w-full flex items-center justify-center px-4 py-20 transition-all duration-700 ease-out ${
            index === activeSection
              ? "opacity-100 translate-y-0"
              : index < activeSection
                ? "opacity-0 -translate-y-12"
                : "opacity-0 translate-y-12"
          }`}
          style={{
            pointerEvents: index === activeSection ? "auto" : "none",
          }}
        >
          <div className="max-w-2xl mx-auto text-center space-y-8">
            {/* Icon */}
            <div className="flex justify-center">{section.icon}</div>

            {/* Content */}
            <div className="space-y-4">
              <h2 className="text-5xl sm:text-6xl font-bold text-foreground text-balance">{section.title}</h2>
              <p className="text-xl text-muted-foreground max-w-xl mx-auto text-balance">{section.description}</p>
            </div>

            {/* CTA Button */}
            {section.cta && (
              <div className="pt-4">
                <Link href={section.cta.href}>
                  <Button size="lg" className="px-8">
                    {section.cta.text}
                  </Button>
                </Link>
              </div>
            )}

            {/* Scroll Indicator */}
            {index < sections.length - 1 && (
              <div className="pt-8 animate-bounce">
                <svg
                  className="w-6 h-6 mx-auto text-muted-foreground"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
            )}
          </div>
        </section>
      ))}

      {/* Progress Indicator */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-40">
        {sections.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              const sectionHeight = window.innerHeight
              window.scrollTo({ top: index * sectionHeight, behavior: "smooth" })
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === activeSection ? "bg-primary w-8" : "bg-muted-foreground"
            }`}
            aria-label={`Go to section ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
