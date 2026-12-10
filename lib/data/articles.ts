export type ArticleSection =
  | { type: "heading"; id: string; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }

export type Article = {
  id: string
  title: string
  slug: string
  excerpt: string
  featuredImage: string
  category: string
  tags: string[]
  author: string
  publishedAt: string
  updatedAt: string
  readingTime: number
  status: "draft" | "published"
  featured: boolean
  seoTitle: string
  metaDescription: string
  focusKeyword: string
  sections: ArticleSection[]
}

export const articleCategories = [
  "Construction Costs",
  "Residential Construction",
  "Commercial Construction",
  "Building Materials",
  "Construction Tips",
  "Project Management",
  "Industry Insights",
] as const

export const articles: Article[] = [
  {
    id: "cost-to-build-3-bedroom-house-kenya-2026",
    title: "How Much Does It Cost to Build a 3-Bedroom House in Kenya in 2026?",
    slug: "cost-to-build-3-bedroom-house-kenya-2026",
    excerpt:
      "Discover the estimated construction costs, materials, labour, finishing expenses and important budgeting considerations when building a three-bedroom house in Kenya.",
    featuredImage: "/images/projects/limuru-3b-ongoing/01.webp",
    category: "Construction Costs",
    tags: [
      "3-bedroom house construction cost Kenya",
      "Building costs in Kenya 2026",
      "Cost per square metre Kenya",
      "House construction budget Kenya",
      "Construction materials prices Kenya",
      "Residential construction companies Kenya",
    ],
    author: "Denwa Innovations Editorial Team",
    publishedAt: "2026-12-10",
    updatedAt: "2026-12-10",
    readingTime: 12,
    status: "published",
    featured: true,
    seoTitle: "Cost of Building a 3-Bedroom House in Kenya in 2026",
    metaDescription:
      "Discover how much it costs to build a 3-bedroom house in Kenya in 2026. Explore construction costs, materials, labour, finishing and budgeting tips.",
    focusKeyword: "Cost of building a 3-bedroom house in Kenya",
    sections: [
      { type: "paragraph", text: "Planning to build a 3-bedroom house in Kenya? One of the first questions you will probably ask is: How much money do I need?" },
      { type: "paragraph", text: "The cost of building a house in Kenya depends on several factors, including the size of the house, architectural design, location, construction materials, labour, foundation requirements and finishing specifications." },
      { type: "paragraph", text: "In 2026, a standard 3-bedroom bungalow of approximately 120–140 square metres could require a construction budget in the region of KES 6 million to KES 9 million or more, depending on the specifications and project scope." },
      { type: "paragraph", text: "This is an indicative planning range, not a fixed market rate. A detailed Bill of Quantities (BQ) and project assessment are necessary to establish the actual cost." },
      { type: "paragraph", text: "In this guide, Denwa Innovations explains the factors that influence construction costs, the different construction stages and how you can plan your budget effectively." },
      { type: "heading", id: "estimated-cost", level: 2, text: "1. Estimated Cost of Building a 3-Bedroom House in Kenya" },
      { type: "paragraph", text: "The following table provides illustrative planning figures for different finishing standards." },
      {
        type: "table",
        headers: ["Finishing standard", "Indicative cost per m²", "Example: 130 m² house"],
        rows: [
          ["Basic", "KES 40,000–45,000", "KES 5.2M–5.85M"],
          ["Standard", "KES 50,000–60,000", "KES 6.5M–7.8M"],
          ["Premium", "KES 65,000–80,000+", "KES 8.45M–10.4M+"],
        ],
      },
      { type: "paragraph", text: "These figures are indicative budgeting assumptions rather than official fixed rates. They primarily represent the building construction allowance. Professional fees, approvals, external works, land and other project-specific expenses may be additional." },
      { type: "paragraph", text: "The Architectural Association of Kenya's Status of the Built Environment Report provides useful industry benchmarks for understanding construction costs and the differences between building categories." },
      { type: "heading", id: "cost-factors", level: 2, text: "2. What Determines the Cost of Building a 3-Bedroom House?" },
      { type: "heading", id: "size-and-design", level: 3, text: "A. Size and Architectural Design" },
      { type: "paragraph", text: "The size of your house is one of the biggest cost determinants." },
      { type: "paragraph", text: "A compact 3-bedroom bungalow will generally cost less than a spacious house with additional living areas, larger bedrooms, ensuite bathrooms and extensive outdoor spaces." },
      { type: "paragraph", text: "The architectural design also matters. Complex roof structures, large window openings, multiple levels and unusual structural features can increase construction costs." },
      { type: "heading", id: "location", level: 3, text: "B. Location of the Construction Site" },
      { type: "paragraph", text: "Where you intend to build can significantly influence your budget." },
      { type: "paragraph", text: "Construction in Nairobi, Kiambu, Machakos, Nakuru and other parts of Kenya may have different costs due to transportation of construction materials, availability of skilled labour, site accessibility, supplier pricing and ground conditions." },
      { type: "heading", id: "materials", level: 3, text: "C. Choice of Construction Materials" },
      { type: "paragraph", text: "The materials selected for your project will influence both the initial construction cost and long-term maintenance requirements." },
      { type: "paragraph", text: "Common choices include machine-cut stones or other approved walling materials, reinforcement steel, cement, concrete, roofing materials, windows, tiles, plumbing fittings and electrical fittings." },
      { type: "paragraph", text: "Consider quality, durability and suitability for your building rather than selecting materials based on price alone." },
      { type: "heading", id: "finishing", level: 3, text: "D. Finishing Specifications" },
      { type: "paragraph", text: "Finishes are among the areas where homeowners have significant control over their construction budgets." },
      { type: "paragraph", text: "Consider the differences between standard and premium tiles, sanitary fittings, ceilings, kitchen cabinetry, doors and windows." },
      { type: "paragraph", text: "You can manage your budget by prioritising quality in important areas while selecting affordable finishes in others." },
      { type: "heading", id: "construction-stages", level: 2, text: "3. Breakdown of the Main Construction Stages" },
      { type: "heading", id: "site-foundation", level: 3, text: "Stage 1: Site Preparation and Foundation" },
      { type: "paragraph", text: "This stage involves preparing the site, excavation, foundation construction and initial concrete works. Foundation requirements depend on soil conditions and structural design." },
      { type: "heading", id: "walling", level: 3, text: "Stage 2: Walling and Structural Works" },
      { type: "paragraph", text: "This involves constructing walls, columns, beams and other structural components." },
      { type: "heading", id: "roofing", level: 3, text: "Stage 3: Roofing" },
      { type: "paragraph", text: "Roofing costs depend on the design and materials selected, including roofing sheets, stone-coated tiles and concrete roof tiles." },
      { type: "heading", id: "services-stage", level: 3, text: "Stage 4: Plumbing and Electrical Installation" },
      { type: "paragraph", text: "This stage includes water supply systems, drainage, electrical wiring, sockets, lighting and other installations." },
      { type: "heading", id: "finishes-stage", level: 3, text: "Stage 5: Plastering and Finishes" },
      { type: "paragraph", text: "Activities include internal and external plastering, tiling, painting, ceiling installation, door and window installation, kitchen fittings and bathroom fittings." },
      { type: "heading", id: "external-works", level: 3, text: "Stage 6: External Works" },
      { type: "paragraph", text: "Depending on your project, external works may include driveways, perimeter walls, gates, landscaping, drainage systems and water storage facilities." },
      { type: "heading", id: "additional-costs", level: 2, text: "4. Additional Costs to Consider When Building in Kenya" },
      { type: "paragraph", text: "Remember to account for:" },
      {
        type: "list",
        items: [
          "Professional fees for architectural services, structural engineering and quantity surveying.",
          "County approvals and applicable statutory charges.",
          "Site investigations and soil testing.",
          "Utility connections.",
          "External works.",
          "A contingency allowance of approximately 10–15%, depending on project circumstances.",
        ],
      },
      { type: "paragraph", text: "These should be established with the relevant professionals before construction begins." },
      { type: "heading", id: "reduce-costs", level: 2, text: "5. How Can You Reduce Construction Costs Without Compromising Quality?" },
      {
        type: "list",
        ordered: true,
        items: [
          "Start with proper architectural plans.",
          "Obtain a detailed Bill of Quantities.",
          "Choose a practical house design.",
          "Compare material suppliers.",
          "Plan construction stages.",
          "Engage qualified professionals.",
          "Monitor project expenditure.",
        ],
      },
      { type: "paragraph", text: "Building within your budget does not mean compromising the safety or durability of your house." },
      { type: "heading", id: "bill-of-quantities", level: 2, text: "6. Why You Should Have a Bill of Quantities Before Construction" },
      { type: "paragraph", text: "A Bill of Quantities is an important document in construction planning." },
      { type: "paragraph", text: "It provides a detailed breakdown of the work, materials, quantities and associated costs required for a project." },
      { type: "paragraph", text: "With a BQ, you can understand expected expenditure, compare contractor quotations, plan material purchases, monitor project costs and identify potential budget variations." },
      { type: "heading", id: "why-denwa", level: 2, text: "7. Why Choose Denwa Innovations for Your Construction Project?" },
      { type: "paragraph", text: "At Denwa Innovations, we provide construction solutions designed around our clients' requirements, project objectives and budgets." },
      { type: "paragraph", text: "Our services include:" },
      {
        type: "list",
        items: [
          "Residential construction.",
          "Commercial construction.",
          "Industrial construction.",
          "Construction project management.",
          "Building and infrastructure works.",
        ],
      },
      { type: "paragraph", text: "We focus on quality workmanship, professional project execution and practical construction solutions." },
      { type: "paragraph", text: "Whether you are planning a family home, a commercial development or an industrial facility, our team can help you take the next step." },
      { type: "heading", id: "faqs", level: 2, text: "8. Frequently Asked Questions" },
      { type: "heading", id: "faq-bungalow-cost", level: 3, text: "How much does it cost to build a 3-bedroom bungalow in Kenya in 2026?" },
      { type: "paragraph", text: "A standard 3-bedroom bungalow may require an indicative construction budget of approximately KES 6 million to KES 9 million or more, depending on its size, location, materials and finishes. A detailed quotation is necessary to establish the actual cost." },
      { type: "heading", id: "faq-size", level: 3, text: "How many square metres is a typical 3-bedroom house?" },
      { type: "paragraph", text: "A 3-bedroom house can range considerably in size. For budgeting purposes, approximately 120–140 square metres is a useful example for a standard bungalow." },
      { type: "heading", id: "faq-land", level: 3, text: "Does the construction cost include land?" },
      { type: "paragraph", text: "No. The estimates in this guide exclude land acquisition costs." },
      { type: "heading", id: "faq-bq", level: 3, text: "Is a Bill of Quantities necessary before building?" },
      { type: "paragraph", text: "A BQ is highly recommended because it provides a structured breakdown of the expected materials, quantities and costs." },
      { type: "heading", id: "faq-phases", level: 3, text: "Can I build a 3-bedroom house in phases?" },
      { type: "paragraph", text: "Yes. Construction can be planned in manageable phases, provided the design, structural requirements and project execution are properly coordinated." },
      { type: "heading", id: "faq-quotation", level: 3, text: "How do I get an accurate construction quotation?" },
      { type: "paragraph", text: "Start with your architectural drawings, project location and preferred specifications. A qualified construction professional can assess the project and prepare an appropriate cost estimate." },
      { type: "heading", id: "ready-to-build", level: 2, text: "Ready to Build Your 3-Bedroom House?" },
      { type: "paragraph", text: "Planning a construction project in Kenya? Let Denwa Innovations help you turn your plans into a well-managed construction project." },
      { type: "paragraph", text: "Get professional guidance, discuss your budget and understand what your project requires before construction begins." },
      { type: "paragraph", text: "Contact Denwa Innovations today for a construction consultation and quotation." },
    ],
  },
]

export function getPublishedArticles() {
  return articles.filter((article) => article.status === "published")
}

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug && article.status === "published")
}
