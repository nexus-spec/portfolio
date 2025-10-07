"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Mail, MapPin, Phone, Send } from "lucide-react"

export function Contact() {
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
    <section id="contact" ref={sectionRef} className="min-h-screen flex items-center py-20 px-6 lg:px-12 lg:pr-24">
      <div className="max-w-3xl w-full">
        <h2
          className={`text-3xl sm:text-4xl font-bold text-foreground mb-12 flex items-center gap-4 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
          }`}
        >
          <span className="text-primary font-mono text-xl">04.</span>
          Get In Touch
          <span className="flex-1 h-px bg-border ml-4 max-w-xs"></span>
        </h2>

        <div className="space-y-12">
          <div
            className={`space-y-4 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h3 className="text-2xl font-bold text-foreground">Let's work together</h3>
            <p className="text-muted-foreground leading-relaxed text-lg">
              I'm currently available for freelance work and full-time opportunities. If you have a project that you
              want to get started, think you need my help with something, or just fancy saying hey, then get in touch.
            </p>
          </div>

          <div
            className={`grid sm:grid-cols-3 gap-4 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <a
              href="mailto:jakinorymnexus@gmail.com"
              className="flex flex-col items-center gap-3 p-6 rounded-lg border border-border hover:border-primary bg-card hover:bg-primary/5 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Email</p>
                <p className="text-sm text-foreground font-medium">jakinorymnexus@gmail.com</p>
              </div>
            </a>

            <a
              href="tel:+1234567890"
              className="flex flex-col items-center gap-3 p-6 rounded-lg border border-border hover:border-primary bg-card hover:bg-primary/5 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Phone</p>
                <p className="text-sm text-foreground font-medium">+234 7062014710</p>
              </div>
            </a>

            <div className="flex flex-col items-center gap-3 p-6 rounded-lg border border-border bg-card">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Location</p>
                <p className="text-sm text-foreground font-medium">Kwara state, Nigeria</p>
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <form className="space-y-6 p-8 rounded-lg border border-border bg-card">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="jakinorymnexus@gmail.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none transition-all"
                  placeholder="Your message..."
                />
              </div>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 group transition-all">
                <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                Send Message
              </Button>
            </form>
          </div>

          <div
            className={`text-center pt-12 transition-all duration-700 delay-400 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            <p className="text-muted-foreground text-sm">Built with Next.js, TypeScript, and Tailwind CSS</p>
            <p className="text-muted-foreground text-sm mt-2">© 2025 Your Name. All rights reserved.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
