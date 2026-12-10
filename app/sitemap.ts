import type { MetadataRoute } from "next"
import { areas } from "@/lib/data/areas"
import { categories } from "@/lib/data/categories"
import { getValidCertificates } from "@/lib/data/certificates"
import { projects } from "@/lib/data/projects"
import { policies } from "@/lib/data/policies"
import { services } from "@/lib/data/services"
import { articles } from "@/lib/data/articles"
import { site } from "@/lib/site"

export const revalidate = 86400

export default function sitemap(): MetadataRoute.Sitemap {
  const publishedPolicies = policies.filter((policy) => policy.published)
  const paths = [
    "",
    "/services",
    ...services.map((service) => `/services/${service.slug}`),
    "/projects",
    ...categories.map((category) => `/projects/category/${category.slug}`),
    ...projects.map((project) => `/projects/${project.slug}`),
    ...areas.map((area) => `/areas/${area.slug}`),
    "/contact",
    "/blog",
    ...articles.filter((article) => article.status === "published").map((article) => `/blog/${article.slug}`),
    "/policies",
    ...publishedPolicies.map((policy) => `/policies/${policy.slug}`),
    ...(getValidCertificates().length > 0 ? ["/certificates"] : []),
  ]

  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }))
}
