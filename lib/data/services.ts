export const services = [
  {
    slug: "residential-construction",
    title: "Residential Construction",
    description:
      "Custom homes, maisonettes, and bungalows built to Kenyan standards with modern amenities and local materials.",
    icon: "home",
    relatedCategorySlugs: ["residential"],
  },
  {
    slug: "commercial-construction",
    title: "Commercial Construction",
    description:
      "Office buildings, shopping malls, and commercial complexes designed for Kenya's growing business sector.",
    icon: "building",
    relatedCategorySlugs: ["commercial"],
  },
  {
    slug: "industrial-construction",
    title: "Industrial Construction",
    description:
      "Warehouses, factories, and industrial facilities built to support Kenya's manufacturing and logistics sectors.",
    icon: "factory",
    relatedCategorySlugs: ["industrial"],
  },
  {
    slug: "infrastructure-projects",
    title: "Infrastructure Projects",
    description:
      "Schools, hospitals, and public facilities contributing to Kenya's development and community growth.",
    icon: "school",
    relatedCategorySlugs: ["infrastructure"],
  },
  {
    slug: "renovation-remodeling",
    title: "Renovation & Remodeling",
    description:
      "Transform existing spaces with modern designs while respecting Kenyan architectural heritage and climate needs.",
    icon: "wrench",
    relatedCategorySlugs: [], // TODO(client): Confirm related project categories for this service.
  },
  {
    slug: "project-management",
    title: "Project Management",
    description:
      "End-to-end project coordination with local expertise, ensuring compliance with Kenyan building codes and regulations.",
    icon: "hammer",
    relatedCategorySlugs: [], // TODO(client): Confirm related project categories for this service.
  },
  {
    slug: "landscaping-gardening-cabros",
    title: "Landscaping Gardening and Cabros",
    description:
      "Complete landscaping solutions including garden design, cabro installation, and outdoor space transformation.",
    icon: "hammer",
    relatedCategorySlugs: ["residential"],
  },
] as const
