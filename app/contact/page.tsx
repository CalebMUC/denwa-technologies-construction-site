import { ContactSection } from "@/components/contact-section"
import type { Metadata } from "next"
import { site } from "@/lib/site"

export function generateMetadata(): Metadata {
  const title = "Contact"
  const description =
    "Contact Denwa Innovations by phone, WhatsApp, email or message for construction inquiries in Kenya."
  return {
    title,
    description,
    alternates: { canonical: "/contact" },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: "/contact",
      siteName: site.name,
      images: ["/og-default.jpg"],
      locale: "en_KE",
      type: "website",
    },
  }
}

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-24">
      <header className="mx-auto max-w-6xl px-8 pt-8">
        <h1 className="text-4xl font-bold text-foreground">Contact {site.name}</h1>
      </header>
      <ContactSection />
    </main>
  )
}
