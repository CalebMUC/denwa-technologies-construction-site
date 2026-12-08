import { ContactSection } from "@/components/contact-section"
import { site } from "@/lib/site"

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
