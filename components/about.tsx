"use client"

import { useEffect, useRef, useState } from "react"
import { Badge } from "@/components/ui/badge"

const skills = [
  "JavaScript (ES6+)",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "NestJS",
  "AdonisJS",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "REST APIs",
  "GraphQL",
]

export function About() {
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
    <section id="about" ref={sectionRef} className="min-h-screen flex items-center py-20 px-6 lg:px-12 lg:pr-24">
      <div className="max-w-3xl w-full">
        <h2
          className={`text-3xl sm:text-4xl font-bold text-foreground mb-12 flex items-center gap-4 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
          }`}
        >
          <span className="text-primary font-mono text-xl">01.</span>
          About Me
          <span className="flex-1 h-px bg-border ml-4 max-w-xs"></span>
        </h2>

        <div className="space-y-8">
          <div
            className={`space-y-4 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-muted-foreground leading-relaxed text-lg">
              Hello! I'm a passionate full-stack developer with a strong foundation in modern web technologies. I enjoy
              creating things that live on the internet, whether that be websites, applications, or anything in between.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              My journey in web development started several years ago, and since then, I've had the privilege of working
              on diverse projects ranging from e-commerce platforms to complex enterprise applications.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              I specialize in building exceptional digital experiences with a focus on{" "}
              <span className="text-primary font-semibold">performance</span>,{" "}
              <span className="text-primary font-semibold">accessibility</span>, and{" "}
              <span className="text-primary font-semibold">clean code</span>.
            </p>
          </div>

          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h3 className="text-xl font-semibold text-foreground mb-4">Technologies I work with:</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all duration-300 cursor-default text-sm px-4 py-2"
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
