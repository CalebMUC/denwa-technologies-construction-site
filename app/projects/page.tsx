import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { categories } from "@/lib/data/categories"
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
          Browse projects by category from the Denwa Innovations portfolio.
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/projects/category/${category.slug}`}
              className="group overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-lg"
            >
              <div className="relative h-56">
                <Image
                  src={category.coverImage}
                  alt={category.coverAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h2 className="mb-2 text-xl font-semibold text-foreground group-hover:text-primary">{category.name}</h2>
                <p className="text-sm text-muted-foreground">
                  {category.projects.length} {category.projects.length === 1 ? "project" : "projects"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
