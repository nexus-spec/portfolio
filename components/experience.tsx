"use client"

import { useEffect, useRef, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { ExternalLink } from "lucide-react"

const experiences = [
  {
    period: "2023 — Present",
    title: "Senior Full Stack Developer",
    company: "Tech Company",
    companyUrl: "https://example.com",
    description:
      "Lead development of scalable web applications using React, Next.js, and Node.js. Collaborate with cross-functional teams to deliver high-quality products that serve thousands of users.",
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    period: "2021 — 2023",
    title: "Full Stack Developer",
    company: "Digital Agency",
    companyUrl: "https://example.com",
    description:
      "Built and maintained multiple client projects using modern web technologies. Implemented responsive designs and optimized application performance for better user experience.",
    technologies: ["React", "NestJS", "MySQL", "AWS"],
  },
  {
    period: "2019 — 2021",
    title: "Frontend Developer",
    company: "Startup Inc",
    companyUrl: "https://example.com",
    description:
      "Developed user-facing features for web applications. Worked closely with designers to implement pixel-perfect interfaces and ensure cross-browser compatibility.",
    technologies: ["JavaScript", "React", "CSS", "REST APIs"],
  },
]

export function Experience() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" ref={sectionRef} className="min-h-screen flex items-center py-20 px-6 lg:px-12 lg:pr-24">
      <div className="max-w-3xl w-full">
        <h2
          className={`text-3xl sm:text-4xl font-bold text-foreground mb-12 flex items-center gap-4 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
          }`}
        >
          <span className="text-primary font-mono text-xl">02.</span>
          Experience
          <span className="flex-1 h-px bg-border ml-4 max-w-xs"></span>
        </h2>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`group transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative pl-8 border-l-2 border-border group-hover:border-primary transition-colors duration-300">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary ring-4 ring-background"></div>

                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground font-mono">{exp.period}</p>

                  <div>
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {exp.title}
                    </h3>
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-medium inline-flex items-center gap-1 hover:underline"
                    >
                      {exp.company}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">{exp.description}</p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-primary/10 text-primary border border-primary/20 text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
