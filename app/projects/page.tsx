import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { Calendar, MapPin } from "lucide-react"
import { projects } from "@/lib/data/projects"
import { JsonLd } from "@/components/json-ld"
import { site } from "@/lib/site"

export function generateMetadata(): Metadata {
  const title = "Construction Projects"
  const description =
    "View residential, commercial, industrial, infrastructure and landscaping projects by Denwa Innovations in Kenya."
  return {
    title,
    description,
    alternates: { canonical: "/projects" },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: "/projects",
      siteName: site.name,
      images: ["/og-default.jpg"],
      locale: "en_KE",
      type: "website",
    },
  }
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <JsonLd breadcrumbs={[{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }]} />
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-4 text-4xl font-bold text-foreground">Construction Projects in Kenya</h1>
        <p className="mb-10 max-w-3xl text-lg text-muted-foreground">
          View ongoing and completed projects from the Denwa Innovations portfolio.
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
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
                <p className="mb-3 flex gap-4 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{project.location}</span>
                  <span className="inline-flex items-center gap-1"><Calendar className="h-4 w-4" />{project.year}</span>
                </p>
                <p className="text-muted-foreground">{project.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
