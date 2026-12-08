import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { areas } from "@/lib/data/areas"
import { projects } from "@/lib/data/projects"
import { JsonLd } from "@/components/json-ld"
import { site } from "@/lib/site"

type AreaPageProps = { params: { town: string } }

export function generateStaticParams() {
  return areas.map(({ slug }) => ({ town: slug }))
}

export function generateMetadata({ params }: AreaPageProps): Metadata {
  const area = areas.find((item) => item.slug === params.town)
  if (!area) return {}
  const title = `Construction in ${area.name}`
  const description = area.description
  const path = `/areas/${area.slug}`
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

export default function AreaPage({ params }: AreaPageProps) {
  const area = areas.find((item) => item.slug === params.town)
  if (!area) notFound()
  const areaProjects = projects.filter((project) => project.towns.includes(area.name))

  return (
    <main className="min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <JsonLd breadcrumbs={[{ name: "Home", path: "/" }, { name: area.name, path: `/areas/${area.slug}` }]} />
        <h1 className="mb-4 text-4xl font-bold text-foreground">Construction Projects in {area.name}</h1>
        <p className="mb-10 max-w-3xl text-lg leading-relaxed text-muted-foreground">{area.description}</p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {areaProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-lg"
            >
              <div className="relative h-56">
                <Image
                  src={project.images[0]}
                  alt={`${project.title} – ${project.location}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h2 className="mb-2 text-xl font-semibold text-foreground group-hover:text-primary">{project.title}</h2>
                <p className="text-sm text-muted-foreground">{project.status} · {project.year}</p>
                <p className="mt-3 text-muted-foreground">{project.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
