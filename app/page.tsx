import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { ProjectsSection } from "@/components/projects-section"
import { WhyChooseUsSection } from "@/components/why-choose-us"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ConsultationSection } from "@/components/consultation-section"
import { ContactSection } from "@/components/contact-section"
import { getValidCertificates } from "@/lib/data/certificates"
import { policies } from "@/lib/data/policies"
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
  const certificates = getValidCertificates().slice(0, 4)
  const hasPublishedPolicies = policies.some((policy) => policy.published)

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
      {certificates.length > 0 && (
        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="certificates-heading">
          <div className="mx-auto max-w-6xl text-center">
            <h2 id="certificates-heading" className="mb-3 text-3xl font-bold text-foreground">
              Certified &amp; Compliant
            </h2>
            <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
              {certificates.map((certificate) => (
                <Link
                  key={certificate.slug}
                  href="/certificates"
                  className="group relative block overflow-hidden rounded-xl border bg-card"
                  aria-label={`View ${certificate.title}`}
                >
                  <div className="relative h-32">
                    <Image
                      src={certificate.image}
                      alt={certificate.alt}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-contain p-2 transition-transform group-hover:scale-105"
                    />
                  </div>
                </Link>
              ))}
            </div>
            <Link href="/certificates" className="font-semibold text-primary hover:underline">
              View certificates
            </Link>
          </div>
        </section>
      )}
      {hasPublishedPolicies && (
        <section className="border-t bg-gray-50 px-4 py-8 text-center">
          <Link href="/policies" className="font-medium text-primary hover:underline">
            Policies &amp; Procedures
          </Link>
        </section>
      )}
    </main>
  )
}
