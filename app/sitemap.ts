import type { MetadataRoute } from "next"
import { areas } from "@/lib/data/areas"
import { projects } from "@/lib/data/projects"
import { services } from "@/lib/data/services"
import { site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    ...services.map((service) => `/services/${service.slug}`),
    "/projects",
    ...projects.map((project) => `/projects/${project.slug}`),
    ...areas.map((area) => `/areas/${area.slug}`),
    "/contact",
  ]

  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }))
}
