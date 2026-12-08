import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Calendar, MapPin } from "lucide-react"
import { projects } from "@/lib/data/projects"

type ProjectPageProps = { params: { slug: string } }

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projects.find((item) => item.slug === params.slug)
  if (!project) notFound()

  return (
    <main className="min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
          <Link href="/projects" className="hover:text-foreground">Projects</Link>
          <span aria-hidden="true"> / </span>
          <span>{project.title}</span>
        </nav>
        <h1 className="mb-4 text-4xl font-bold text-foreground">{project.title}</h1>
        <div className="mb-6 flex flex-wrap gap-5 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{project.location}</span>
          <span className="inline-flex items-center gap-1"><Calendar className="h-4 w-4" />{project.year}</span>
          <span>{project.category} · {project.status}</span>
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
      </article>
    </main>
  )
}
