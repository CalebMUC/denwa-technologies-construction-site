import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { categories } from "@/lib/data/categories"
import { services } from "@/lib/data/services"
import { JsonLd } from "@/components/json-ld"
import { site } from "@/lib/site"

type ServicePageProps = { params: { slug: string } }

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: ServicePageProps): Metadata {
  const service = services.find((item) => item.slug === params.slug)
  if (!service) return {}
  const title = service.title
  const description = `Get information about ${service.title.toLowerCase()} from Denwa Innovations in Kenya and enquire about your project.`
  const path = `/services/${service.slug}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      images: ["/og-default.jpg"],
      locale: "en_KE",
      type: "website",
    },
  }
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = services.find((item) => item.slug === params.slug)
  if (!service) notFound()
  const relatedCategories = categories.filter((category) =>
    service.relatedCategorySlugs.some((slug) => slug === category.slug),
  )

  return (
    <main className="min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <JsonLd
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
        service={service}
      />
      <div className="mx-auto max-w-4xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
          <Link href="/services" className="hover:text-foreground">Services</Link>
          <span aria-hidden="true"> / </span>
          <span>{service.title}</span>
        </nav>
        <h1 className="mb-6 text-4xl font-bold text-foreground">{service.title}</h1>
        <p className="mb-8 text-lg leading-relaxed text-muted-foreground">{service.description}</p>
        <Button asChild size="lg"><Link href="/contact">Request a project consultation</Link></Button>
        {relatedCategories.length > 0 && (
          <section className="mt-12" aria-labelledby="related-project-categories">
            <h2 id="related-project-categories" className="mb-4 text-2xl font-semibold text-foreground">
              Related project categories
            </h2>
            <div className="flex flex-wrap gap-3">
              {relatedCategories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/projects/category/${category.slug}`}
                  className="rounded-full border px-4 py-2 text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {category.name} ({category.projects.length})
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
