import { areas } from "@/lib/data/areas"
import { services } from "@/lib/data/services"
import { site } from "@/lib/site"

type Breadcrumb = { name: string; path: string }
type ServiceInfo = { slug: string; title: string; description: string }

export function JsonLd({
  breadcrumbs,
  service,
}: {
  breadcrumbs?: Breadcrumb[]
  service?: ServiceInfo
}) {
  const sameAs = Object.values(site.socials).filter((url): url is string => Boolean(url))
  const contractor = {
    "@type": "GeneralContractor",
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    logo: `${site.url}/Logo/denwainnovation.jpg`,
    telephone: site.phone,
    email: site.email,
    openingHoursSpecification: site.hours.map((hours, index) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: index === 0
        ? ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
        : ["Saturday"],
      opens: hours.open,
      closes: hours.close,
    })),
    areaServed: ["Nyeri", "Limuru", "Ruiru", "Nairobi"].map((name) => ({
      "@type": "City",
      name,
      addressCountry: "KE",
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Construction Services",
      itemListElement: services.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.title,
          description: item.description,
          url: `${site.url}/services/${item.slug}`,
        },
      })),
    },
    ...(site.address
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: site.address,
            addressCountry: "KE",
          },
        }
      : {}),
    ...(site.geo
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: site.geo.latitude,
            longitude: site.geo.longitude,
          },
        }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
  }
  const graph: Record<string, unknown>[] = [contractor]

  if (breadcrumbs) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((breadcrumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: breadcrumb.name,
        item: `${site.url}${breadcrumb.path}`,
      })),
    })
  }

  if (service) {
    graph.push({
      "@type": "Service",
      name: service.title,
      description: service.description,
      url: `${site.url}/services/${service.slug}`,
      provider: { "@id": `${site.url}/#business` },
      areaServed: areas.map((area) => area.name),
    })
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }}
    />
  )
}
