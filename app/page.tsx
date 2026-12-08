import type { Metadata } from "next"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { ProjectsSection } from "@/components/projects-section"
import { WhyChooseUsSection } from "@/components/why-choose-us"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ConsultationSection } from "@/components/consultation-section"
import { ContactSection } from "@/components/contact-section"
import { site } from "@/lib/site"

export function generateMetadata(): Metadata {
  const title = "Construction in Nyeri, Limuru & Ruiru"
  const description =
    "Denwa Innovations provides construction services in Nyeri, Limuru and Ruiru, Kenya. Explore our projects and request a quote."
  return {
    title,
    description,
    alternates: { canonical: "/" },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: "/",
      siteName: site.name,
      images: ["/og-default.jpg"],
      locale: "en_KE",
      type: "website",
    },
  }
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <ConsultationSection />
      <ContactSection />
    </main>
  )
}
