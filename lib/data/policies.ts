import { site } from "@/lib/site"

export type Policy = {
  slug: string
  title: string
  summary: string
  kind: "policy" | "procedure"
  version?: string
  effectiveDate?: string
  reviewDate?: string
  sections: { heading: string; body: string[] }[]
  pdf?: string
  published: boolean
}

export const policies: Policy[] = [
  {
    slug: "health-and-safety",
    title: "Health and Safety Policy",
    summary: "Draft headings awaiting client content.",
    kind: "policy",
    sections: [
      { heading: "Purpose", body: ["TODO(client)"] },
      { heading: "Scope", body: ["TODO(client)"] },
      { heading: "Responsibilities", body: ["TODO(client)"] },
      { heading: "Training and communication", body: ["TODO(client)"] },
      { heading: "Records and review", body: ["TODO(client)"] },
    ],
    published: false,
  },
  {
    slug: "quality",
    title: "Quality Policy",
    summary: "Draft headings awaiting client content.",
    kind: "policy",
    sections: [
      { heading: "Purpose", body: ["TODO(client)"] },
      { heading: "Scope", body: ["TODO(client)"] },
      { heading: "Quality checks", body: ["TODO(client)"] },
      { heading: "Records and corrective actions", body: ["TODO(client)"] },
      { heading: "Review", body: ["TODO(client)"] },
    ],
    published: false,
  },
  {
    slug: "environmental",
    title: "Environmental Policy",
    summary: "Draft headings awaiting client content.",
    kind: "policy",
    sections: [
      { heading: "Purpose", body: ["TODO(client)"] },
      { heading: "Scope", body: ["TODO(client)"] },
      { heading: "Environmental considerations", body: ["TODO(client)"] },
      { heading: "Waste and resource use", body: ["TODO(client)"] },
      { heading: "Records and review", body: ["TODO(client)"] },
    ],
    published: false,
  },
  {
    slug: "ethics-and-conduct",
    title: "Ethics and Conduct Policy",
    summary: "Draft headings awaiting client content.",
    kind: "policy",
    sections: [
      { heading: "Purpose", body: ["TODO(client)"] },
      { heading: "Expected conduct", body: ["TODO(client)"] },
      { heading: "Conflicts of interest", body: ["TODO(client)"] },
      { heading: "Raising concerns", body: ["TODO(client)"] },
      { heading: "Review", body: ["TODO(client)"] },
    ],
    published: false,
  },
  {
    slug: "equal-opportunity",
    title: "Equal Opportunity Policy",
    summary: "Draft headings awaiting client content.",
    kind: "policy",
    sections: [
      { heading: "Purpose", body: ["TODO(client)"] },
      { heading: "Scope", body: ["TODO(client)"] },
      { heading: "Workplace practices", body: ["TODO(client)"] },
      { heading: "Raising concerns", body: ["TODO(client)"] },
      { heading: "Review", body: ["TODO(client)"] },
    ],
    published: false,
  },
  {
    slug: "how-we-work",
    title: "How We Work: Quote to Handover",
    summary: "Draft headings awaiting client content.",
    kind: "procedure",
    sections: [
      { heading: "Enquiry and quote", body: ["TODO(client)"] },
      { heading: "Planning and preparation", body: ["TODO(client)"] },
      { heading: "Project delivery", body: ["TODO(client)"] },
      { heading: "Handover", body: ["TODO(client)"] },
    ],
    published: false,
  },
  {
    slug: "site-safety-and-induction",
    title: "Site Safety and Induction Procedure",
    summary: "Draft headings awaiting client content.",
    kind: "procedure",
    sections: [
      { heading: "Before entering a site", body: ["TODO(client)"] },
      { heading: "Site induction", body: ["TODO(client)"] },
      { heading: "Safety concerns and incidents", body: ["TODO(client)"] },
      { heading: "Records and review", body: ["TODO(client)"] },
    ],
    published: false,
  },
  {
    slug: "complaints-and-defects",
    title: "Complaints and Defects Procedure",
    summary: "Draft headings awaiting client content.",
    kind: "procedure",
    sections: [
      { heading: "Submitting a complaint", body: ["TODO(client)"] },
      { heading: "Review and response", body: ["TODO(client)"] },
      { heading: "Defects", body: ["TODO(client)"] },
      { heading: "Closure and records", body: ["TODO(client)"] },
    ],
    published: false,
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    summary: "What information website forms collect and how it is handled.",
    kind: "policy",
    sections: [
      {
        heading: "Information collected",
        body: [
          "The contact form asks for your name and phone number; email and message are optional. The quote form asks for your name, phone number, project type, project location and project description. Email, budget, timeline, property size, selected services and additional information are optional.",
        ],
      },
      {
        heading: "How enquiries are handled",
        body: [
          "Quote requests are inserted into the Supabase quotes table. The website sends contact messages and quote notifications through Brevo. If you include an email address on a quote request, the website also attempts to send a confirmation through Brevo.",
          "The website code does not store contact-form submissions in Supabase. It sends those submissions to the configured contact email through Brevo.",
        ],
      },
      {
        heading: "Analytics",
        body: [
          "The website uses Vercel Analytics. Google Analytics 4 is loaded when the NEXT_PUBLIC_GA_ID environment variable is configured.",
        ],
      },
      {
        heading: "Deletion requests",
        body: [
          `To request deletion of information you submitted through a form, email ${site.email}. The website code does not define an automatic data-retention period.`,
        ],
      },
      {
        heading: "Kenya Data Protection Act",
        body: [
          "This notice is written with reference to the Kenya Data Protection Act, 2019. It describes the website's current form and analytics behavior and is not a statement of legal compliance.",
        ],
      },
    ],
    published: true,
  },
  {
    slug: "terms",
    title: "Terms of Use",
    summary: "Plain-language terms for using this website.",
    kind: "policy",
    sections: [
      {
        heading: "Website information",
        body: [
          "This website provides general information about Denwa Innovations' construction services and selected projects. Contact the company for information about a particular enquiry.",
        ],
      },
      {
        heading: "Enquiries and project arrangements",
        body: [
          "Submitting a contact or quote form is an enquiry. It does not set a project price, scope or schedule. Any project-specific arrangements should be confirmed directly with Denwa Innovations.",
        ],
      },
      {
        heading: "Project information",
        body: [
          "Project descriptions and images are provided to show examples from the portfolio. Information on this website may be updated as the portfolio and services change.",
        ],
      },
      {
        heading: "Contact",
        body: [`For questions about these terms, email ${site.email}.`],
      },
    ],
    published: true,
  },
]
