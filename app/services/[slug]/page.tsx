import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { services } from "@/lib/data/services"

type ServicePageProps = { params: { slug: string } }

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = services.find((item) => item.slug === params.slug)
  if (!service) notFound()

  return (
    <main className="min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
          <Link href="/services" className="hover:text-foreground">Services</Link>
          <span aria-hidden="true"> / </span>
          <span>{service.title}</span>
        </nav>
        <h1 className="mb-6 text-4xl font-bold text-foreground">{service.title}</h1>
        <p className="mb-8 text-lg leading-relaxed text-muted-foreground">{service.description}</p>
        <Button asChild size="lg"><Link href="/contact">Request a project consultation</Link></Button>
      </div>
    </main>
  )
}
