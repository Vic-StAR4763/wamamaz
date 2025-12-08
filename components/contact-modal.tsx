"use client"

import { X } from "lucide-react"

interface ContactModalProps {
  open: boolean
  onClose: () => void
  type: "admin" | "whatsapp"
}

export default function ContactModal({ open, onClose, type }: ContactModalProps) {
  if (!open) return null

  const adminUrl = "https://api.whatsapp.com/send?phone=+254755878542&text=Hello%20admin"
  const whatsappUrl = "https://chat.whatsapp.com/EHvWzPCGnfc2qIRDxqlgVx"
  const targetUrl = type === "admin" ? adminUrl : whatsappUrl

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-card border border-border rounded-xl max-w-md w-full">
          {/* Header */}
          <div className="flex justify-between items-center p-6 border-b border-border">
            <h2 className="text-xl font-semibold">{type === "admin" ? "Contact Admin" : "Join Community"}</h2>
            <button onClick={onClose} className="p-1 hover:bg-secondary rounded-lg transition">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <p className="text-muted-foreground mb-6">
              {type === "admin"
                ? "Connect with our admin team on WhatsApp for any inquiries, support, or partnership opportunities."
                : "Join our exclusive WhatsApp community to connect with members, share experiences, and get updates on new companions and events."}
            </p>

            <div className="mb-6 p-4 bg-secondary/50 rounded-lg">
              <p className="text-sm font-medium text-foreground mb-2">
                {type === "admin" ? "+254 755 878 542" : "Community WhatsApp Group"}
              </p>
              <p className="text-xs text-muted-foreground">
                {type === "admin" ? "Click below to open WhatsApp" : "Click below to join the group"}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-border hover:border-primary text-foreground font-medium rounded-lg transition-colors"
              >
                Cancel
              </button>
              <a
                href={targetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-4 py-2 bg-primary hover:bg-accent text-primary-foreground font-medium rounded-lg transition-colors text-center"
              >
                {type === "admin" ? "Message Admin" : "Join Group"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
