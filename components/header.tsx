"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

interface HeaderProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

export default function Header({ activeSection, setActiveSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const sections = [
    { id: "wamamaz", label: "Sugarmummies" },
    { id: "connections", label: "Hookups" },
    { id: "hotels", label: "Hotels" },
    { id: "community", label: "Community" },
  ]

  const handleSectionChange = (section: string) => {
    setActiveSection(section)
    setMenuOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <button
            onClick={() => handleSectionChange("wamamaz")}
            className="flex items-center gap-2 text-2xl font-light tracking-tight text-primary hover:text-accent transition"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-semibold">W</span>
            </div>
            <span className="hidden sm:inline">Wamamaz</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => handleSectionChange(section.id)}
                className={`text-sm font-medium transition-colors ${
                  activeSection === section.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {section.label}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 hover:bg-secondary rounded-lg transition"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => handleSectionChange(section.id)}
                className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                  activeSection === section.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {section.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
