"use client"

import { useState } from "react"
import { Users, MessageCircle } from "lucide-react"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import CompanionGrid from "@/components/companion-grid"
import HotelSection from "@/components/hotel-section"
import ContactModal from "@/components/contact-modal"

export default function Home() {
  const [activeSection, setActiveSection] = useState("wamamaz")
  const [contactModalOpen, setContactModalOpen] = useState(false)
  const [whatsappModalOpen, setWhatsappModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />

      <main className="pt-20 flex-1">
        {/* Hero Section */}
        {activeSection === "wamamaz" && (
          <>
            <HeroSection />

            {/* Wamamaz Featured Companions */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <div className="mb-12">
                <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-balance mb-4">
                  Available Sugarmummies
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl">
                  Discover our carefully curated selection of verified sugarmummies offering financial assistance,
                  support, growth and meaningful connections.
                </p>
              </div>
              <CompanionGrid type="wamamaz" />
            </section>
          </>
        )}

        {/* Connections Section */}
        {activeSection === "connections" && (
          <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-balance mb-4">
                Social Experiences & Connections
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Schedule unique social outings, guided tours, and memorable experiences with our verified companions.
                All interactions are professional and respectful.
              </p>
            </div>
            <CompanionGrid type="connections" />
          </section>
        )}

        {/* Hotel Booking Section */}
        {activeSection === "hotels" && <HotelSection />}

        {/* Community & Contact */}
        {activeSection === "community" && (
          <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div>
                <h2 className="text-4xl sm:text-5xl font-light tracking-tight mb-4">Join Our Community</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Connect with like-minded individuals, share experiences, and be part of an exclusive network of
                  professionals and companions.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <button
                  onClick={() => setWhatsappModalOpen(true)}
                  className="flex items-center justify-center gap-2 bg-primary hover:bg-accent text-primary-foreground px-8 py-4 rounded-lg font-medium transition-colors"
                >
                  <Users className="w-5 h-5" />
                  Join WhatsApp Group
                </button>
                <button
                  onClick={() => setContactModalOpen(true)}
                  className="flex items-center justify-center gap-2 bg-secondary hover:bg-accent text-secondary-foreground px-8 py-4 rounded-lg font-medium transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  Contact Admin
                </button>
              </div>
            </div>

            {/* Community Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { label: "Active Companions", value: "150+" },
                { label: "Community Members", value: "5,000+" },
                { label: "Verified Experiences", value: "2,000+" },
              ].map((stat, i) => (
                <div key={i} className="bg-card border border-border rounded-lg p-6 text-center">
                  <div className="text-3xl font-light text-primary mb-2">{stat.value}</div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Modals */}
      <ContactModal open={contactModalOpen} onClose={() => setContactModalOpen(false)} type="admin" />
      <ContactModal open={whatsappModalOpen} onClose={() => setWhatsappModalOpen(false)} type="whatsapp" />

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/5 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-foreground mb-4">Wamamaz</h3>
              <p className="text-sm text-muted-foreground">
                Premium social networking and companion platform in Kenya.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <button onClick={() => setActiveSection("wamamaz")} className="hover:text-foreground transition">
                    Featured Companions
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveSection("connections")} className="hover:text-foreground transition">
                    Connections
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveSection("hotels")} className="hover:text-foreground transition">
                    Hotels
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Community</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <button onClick={() => setActiveSection("community")} className="hover:text-foreground transition">
                    Join Community
                  </button>
                </li>
                <li>
                  <a
                    href="https://api.whatsapp.com/send?phone=+254755878542"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition"
                  >
                    Contact Admin
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Payment</h4>
              <p className="text-sm text-muted-foreground">M-Pesa: 0784504917</p>
            </div>
          </div>
          <div className="border-t border-border pt-8">
            <div className="flex flex-col items-center justify-center gap-4 mb-8">
              <img src="/nextech-logo.png" alt="NexTech Logo" className="w-auto h-12" />
              <p className="text-sm text-muted-foreground font-medium">Powered by NexTech</p>
            </div>
            <div className="flex justify-between items-center text-sm text-muted-foreground">
              <p>&copy; 2025 Wamamaz. All rights reserved.</p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-foreground transition">
                  Privacy
                </a>
                <a href="#" className="hover:text-foreground transition">
                  Terms
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
