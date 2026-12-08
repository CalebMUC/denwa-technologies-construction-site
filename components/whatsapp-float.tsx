"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { site } from "@/lib/site"
import { trackClickWhatsApp } from "@/lib/track"

export function WhatsAppFloat() {
  const handleWhatsAppClick = () => {
    const phoneNumber = site.phone.replace(/\D/g, "")
    const message = `Hello! I'm interested in your construction services. Page: ${window.location.pathname}`
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    trackClickWhatsApp()
    window.open(whatsappUrl, "_blank", "noopener,noreferrer")
  }

  return (
    <div className="print-hidden fixed bottom-6 right-6 z-50">
      <Button
        onClick={handleWhatsAppClick}
        size="lg"
        className="rounded-full w-14 h-14 bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    </div>
  )
}
