import Image from "next/image"
import Link from "next/link"
import { Calendar, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { projects } from "@/lib/data/projects"

export function ProjectsSection() {
  const featuredProjects = projects.filter((project) => project.featured)

  return (
    <section id="projects" className="relative overflow-hidden bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-semibold text-foreground md:text-4xl">
            Our Projects <span className="text-primary">Across Kenya</span>
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Ongoing and completed projects showcasing residential, commercial, and infrastructure construction.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <Link key={project.slug} href={`/projects/${project.slug}`} className="group">
              <Card className="h-full overflow-hidden border-0 shadow-md transition-shadow hover:shadow-xl">
                <div className="relative h-56">
                  <Image
                    src={project.images[0]}
                    alt={`${project.title} – ${project.location}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-5">
                  <h3 className="mb-2 text-lg font-semibold text-foreground group-hover:text-primary">{project.title}</h3>
                  <div className="mb-3 flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{project.location}</span>
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{project.year}</span>
                  </div>
                  <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/projects">View All Projects</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
