"use client"

import { Github, Linkedin, Mail, Twitter } from "lucide-react"
import Link from "next/link"

interface SidebarProps {
  activeSection: string
}

export function Sidebar({ activeSection }: SidebarProps) {
  const navItems = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ]

  return (
    <aside className="fixed left-0 top-0 h-screen w-full lg:w-[450px] flex flex-col justify-between p-8 lg:p-12 max-lg:hidden">
      <div className="space-y-8">
        <div className="space-y-4 animate-fade-in">
          <h1 className="text-5xl font-bold text-foreground">Ayodele Akinkunmi Joseph</h1>
          <h2 className="text-2xl font-semibold text-primary">Full Stack Developer</h2>
          <p className="text-lg text-muted-foreground max-w-sm">
            I build exceptional digital experiences with modern web technologies.
          </p>
        </div>

        <nav className="space-y-4 animate-slide-in-left delay-200">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link block text-sm font-medium uppercase tracking-widest ${
                activeSection === item.id ? "active text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="flex gap-6 animate-fade-in delay-300">
        <Link
          href="https://github.com"
          target="_blank"
          className="text-muted-foreground hover:text-primary transition-colors duration-300"
        >
          <Github className="w-6 h-6" />
        </Link>
        <Link
          href="https://linkedin.com"
          target="_blank"
          className="text-muted-foreground hover:text-primary transition-colors duration-300"
        >
          <Linkedin className="w-6 h-6" />
        </Link>
        <Link
          href="https://twitter.com"
          target="_blank"
          className="text-muted-foreground hover:text-primary transition-colors duration-300"
        >
          <Twitter className="w-6 h-6" />
        </Link>
        <Link
          href="mailto:your.email@example.com"
          className="text-muted-foreground hover:text-primary transition-colors duration-300"
        >
          <Mail className="w-6 h-6" />
        </Link>
      </div>
    </aside>
  )
}
