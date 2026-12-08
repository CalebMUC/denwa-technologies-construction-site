"use client"

import { site } from "@/lib/site"

type EventParameter = string | number | boolean

declare global {
  interface Window {
    gtag?: (command: "event", eventName: string, parameters?: Record<string, EventParameter>) => void
  }
}

function track(eventName: string, parameters?: Record<string, EventParameter>) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, parameters)
  }
}

export function trackGenerateLead(method: "quote" | "contact") {
  track("generate_lead", { method })
}

export function trackClickWhatsApp() {
  track("click_whatsapp", { page_path: window.location.pathname })
}

export function trackClickCall() {
  track("click_call", { phone: site.phone })
}
