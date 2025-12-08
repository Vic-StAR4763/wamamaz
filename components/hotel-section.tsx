"use client"

import { useState } from "react"
import { MapPin, Phone } from "lucide-react"

const hotels = [
  {
    id: 1,
    name: "The Serena Hotel",
    location: "Nairobi - Westlands",
    pricePerNight: "KES 25,000+",
    deposit: "KES 5,000",
    description:
      "Five-star luxury hotel with world-class amenities, spa, and fine dining. Perfect for upscale experiences.",
    image: "/luxury-five-star-hotel-serena-elegant-nairobi.jpg",
  },
  {
    id: 2,
    name: "Safari Park Hotel",
    location: "Nairobi - Suburb",
    pricePerNight: "KES 12,000+",
    deposit: "KES 2,000",
    description: "Beautiful resort with extensive gardens, pool, and conference facilities. Great for relaxation.",
    image: "/resort-hotel-pool-gardens-safari-park.jpg",
  },
  {
    id: 3,
    name: "Radisson Blu Hotel",
    location: "Westlands - CBD",
    pricePerNight: "KES 20,000+",
    deposit: "KES 4,000",
    description: "Modern luxury hotel with contemporary design, premium rooms, and excellent service.",
    image: "/modern-luxury-radisson-blu-hotel-contemporary.jpg",
  },
  {
    id: 4,
    name: "Villa Rosa Kempinski",
    location: "Westlands - Exclusive",
    pricePerNight: "KES 30,000+",
    deposit: "KES 6,000",
    description: "Ultra-luxury 5-star hotel featuring premium suites, Michelin-star dining, and exclusive services.",
    image: "/ultra-luxury-kempinski-hotel-premium-exclusive.jpg",
  },
  {
    id: 5,
    name: "Crowne Plaza Nairobi",
    location: "Upper Hill",
    pricePerNight: "KES 15,000+",
    deposit: "KES 3,000",
    description: "Sophisticated business hotel with excellent facilities, rooftop bar, and prime location.",
    image: "/crowne-plaza-business-hotel-sophisticated-bar.jpg",
  },
  {
    id: 6,
    name: "The Bomas Hotel",
    location: "South Nairobi",
    pricePerNight: "KES 10,000+",
    deposit: "KES 1,500",
    description: "Comfortable boutique hotel with personalized service and convenient access to attractions.",
    image: "/boutique-hotel-comfortable-personalized-service.jpg",
  },
]

export default function HotelSection() {
  const [selectedHotel, setSelectedHotel] = useState<number | null>(null)

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-12">
        <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-balance mb-4">Premium Hotels in Kenya</h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Curated selection of luxury hotels perfect for your social experiences and memorable occasions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hotels.map((hotel) => (
          <div
            key={hotel.id}
            className="rounded-xl overflow-hidden border border-border hover:border-primary transition-all hover:shadow-lg cursor-pointer"
            onClick={() => setSelectedHotel(selectedHotel === hotel.id ? null : hotel.id)}
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden bg-secondary">
              <img
                src={hotel.image || "/placeholder.svg"}
                alt={hotel.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{hotel.name}</h3>

              <div className="space-y-3 mb-4">
                <p className="flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                  <span>{hotel.location}</span>
                </p>
                <p className="text-sm text-foreground">{hotel.description}</p>
              </div>

              {/* Expanded Details */}
              {selectedHotel === hotel.id && (
                <div className="mb-4 pt-4 border-t border-border space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Price per Night:</span>
                    <span className="font-semibold text-primary">{hotel.pricePerNight}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Deposit:</span>
                    <span className="font-semibold text-primary">{hotel.deposit}</span>
                  </div>
                </div>
              )}

              {/* Footer */}
              <div className="flex gap-2 pt-4 border-t border-border">
                <button className="flex-1 px-4 py-2 bg-primary hover:bg-accent text-primary-foreground font-medium rounded-lg transition-colors text-sm">
                  Book Now
                </button>
                <a
                  href="https://api.whatsapp.com/send?phone=+254755878542&text=I%20am%20interested%20in%20booking%20a%20hotel%20experience"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 py-2 border border-border hover:border-primary text-foreground font-medium rounded-lg transition-colors text-sm flex items-center justify-center"
                >
                  <Phone className="w-4 h-4 mr-1" />
                  Contact
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
