import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { categories } from "@/lib/data/categories"
import { JsonLd } from "@/components/json-ld"
import { site } from "@/lib/site"

type CategoryPageProps = { params: { slug: string } }

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: CategoryPageProps): Metadata {
  const category = categories.find((item) => item.slug === params.slug)
  if (!category) return {}

  const title = `${category.name} Construction Projects`
  const description = `Explore ${category.projects.length} ${category.name.toLowerCase()} construction ${
    category.projects.length === 1 ? "project" : "projects"
  } by Denwa Innovations in Kenya.`
  const path = `/projects/category/${category.slug}`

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

export default function ProjectCategoryPage({ params }: CategoryPageProps) {
  const category = categories.find((item) => item.slug === params.slug)
  if (!category) notFound()

  return (
    <main className="min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <JsonLd
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: category.name, path: `/projects/category/${category.slug}` },
        ]}
      />
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
          <Link href="/projects" className="hover:text-foreground">Projects</Link>
          <span aria-hidden="true"> / </span>
          <span>{category.name}</span>
        </nav>
        <h1 className="mb-4 text-4xl font-bold text-foreground">{category.name} Projects</h1>
        <p className="mb-10 max-w-3xl text-lg text-muted-foreground">
          {category.projects.length} {category.projects.length === 1 ? "project" : "projects"} in this category.
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {category.projects.map((project) => (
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
                <p className="mb-3 text-sm text-muted-foreground">{project.location} · {project.year}</p>
                <p className="text-muted-foreground">{project.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
