import { projects } from "./projects"

export function getCategorySlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

export const categories = [...new Set(projects.map((project) => project.category))].map((name) => {
  const categoryProjects = projects.filter((project) => project.category === name)
  const coverProject = categoryProjects[0]

  return {
    slug: getCategorySlug(name),
    name,
    projects: categoryProjects,
    coverImage: coverProject.images[0],
    coverAlt: `${coverProject.title} – ${coverProject.location}`,
  }
})
