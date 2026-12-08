import Link from "next/link"
import type { Metadata } from "next"
import { JsonLd } from "@/components/json-ld"
import { services } from "@/lib/data/services"
import { site } from "@/lib/site"

export function generateMetadata(): Metadata {
  const title = "Construction Services"
  const description =
    "Residential, commercial, industrial, infrastructure and renovation services from Denwa Innovations in Kenya. Review our services and enquire."
  return {
    title,
    description,
    alternates: { canonical: "/services" },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: "/services",
      siteName: site.name,
      images: ["/og-default.jpg"],
      locale: "en_KE",
      type: "website",
    },
  }
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <JsonLd breadcrumbs={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-4 text-4xl font-bold text-foreground">Construction Services in Kenya</h1>
        <p className="mb-10 max-w-3xl text-lg text-muted-foreground">
          Explore residential, commercial, industrial, infrastructure, renovation, management, and landscaping services.
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="rounded-xl border bg-card p-6 transition-shadow hover:shadow-lg"
            >
              <h2 className="mb-3 text-xl font-semibold text-foreground">{service.title}</h2>
              <p className="text-muted-foreground">{service.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
