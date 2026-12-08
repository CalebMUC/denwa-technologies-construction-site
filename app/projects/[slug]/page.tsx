import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Calendar, MapPin } from "lucide-react"
import { JsonLd } from "@/components/json-ld"
import { categories, getCategorySlug } from "@/lib/data/categories"
import { projects } from "@/lib/data/projects"
import { site } from "@/lib/site"

type ProjectPageProps = { params: { slug: string } }

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = projects.find((item) => item.slug === params.slug)
  if (!project) return {}
  const title = project.title
  const description = project.description
  const path = `/projects/${project.slug}`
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

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projects.find((item) => item.slug === params.slug)
  if (!project) notFound()
  const category = categories.find((item) => item.name === project.category)
  const moreProjects = projects
    .filter((item) => item.category === project.category && item.slug !== project.slug)
    .slice(0, 3)

  return (
    <main className="min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-6xl">
        <JsonLd
          breadcrumbs={[
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: project.category, path: `/projects/category/${getCategorySlug(project.category)}` },
            { name: project.title, path: `/projects/${project.slug}` },
          ]}
        />
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
          <Link href="/projects" className="hover:text-foreground">Projects</Link>
          <span aria-hidden="true"> / </span>
          <span>{project.title}</span>
        </nav>
        <h1 className="mb-4 text-4xl font-bold text-foreground">{project.title}</h1>
        <div className="mb-6 flex flex-wrap gap-5 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{project.location}</span>
          <span className="inline-flex items-center gap-1"><Calendar className="h-4 w-4" />{project.year}</span>
          <Link href={`/projects/category/${getCategorySlug(project.category)}`} className="hover:text-foreground">
            {project.category}
          </Link>
          <span>{project.status}</span>
        </div>
        <p className="mb-10 max-w-4xl text-lg leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {project.images.map((image) => (
            <div key={image} className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src={image}
                alt={`${project.title} – ${project.location}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        {moreProjects.length > 0 && category && (
          <section className="mt-16" aria-labelledby="more-category-projects">
            <h2 id="more-category-projects" className="mb-6 text-2xl font-bold text-foreground">
              More {category.name} projects
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {moreProjects.map((relatedProject) => (
                <Link
                  key={relatedProject.slug}
                  href={`/projects/${relatedProject.slug}`}
                  className="group overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-lg"
                >
                  <div className="relative h-48">
                    <Image
                      src={relatedProject.images[0]}
                      alt={`${relatedProject.title} – ${relatedProject.location}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <h3 className="p-4 font-semibold text-foreground group-hover:text-primary">{relatedProject.title}</h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </main>
  )
}
