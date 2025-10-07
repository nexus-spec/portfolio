"use client"

import { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center px-6 lg:px-12 lg:pr-24">
      <div className="max-w-3xl w-full space-y-6">
        <p
          className={`text-primary text-base font-mono transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "100ms" }}
        >
          Hi, my name is
        </p>

        <h1
          className={`text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "200ms" }}
        >
         Ayodele Akinkunmi Joseph
        </h1>

        <h2
          className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-muted-foreground transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "300ms" }}
        >
          I build exceptional digital experiences.
        </h2>

        <p
          className={`text-lg text-muted-foreground max-w-2xl leading-relaxed transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          I'm a full-stack developer specializing in building high-quality web applications with{" "}
          <span className="text-primary font-semibold">React</span>,{" "}
          <span className="text-primary font-semibold">Next.js</span>,{" "}
          <span className="text-primary font-semibold">Node.js</span>, and{" "}
          <span className="text-primary font-semibold">TypeScript</span>. Currently focused on creating accessible,
          user-centered products.
        </p>

        <div
          className={`pt-8 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "500ms" }}
        >
          <Button
            size="lg"
            className="bg-transparent border-2 border-primary text-primary hover:bg-primary/10 group transition-all duration-300"
            asChild
          >
            <a href="#projects" className="flex items-center gap-2">
              View My Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
