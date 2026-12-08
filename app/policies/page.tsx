import Link from "next/link"
import type { Metadata } from "next"
import { JsonLd } from "@/components/json-ld"
import { policies } from "@/lib/data/policies"
import { site } from "@/lib/site"

const publishedPolicies = policies.filter((policy) => policy.published)

export function generateMetadata(): Metadata {
  const title = "Policies & Procedures"
  const description = "Read the published privacy policy and terms of use for Denwa Innovations."

  return {
    title,
    description,
    alternates: { canonical: "/policies" },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: "/policies",
      siteName: site.name,
      images: ["/og-default.jpg"],
      locale: "en_KE",
      type: "website",
    },
  }
}

export default function PoliciesPage() {
  const policyEntries = publishedPolicies.filter((policy) => policy.kind === "policy")
  const procedureEntries = publishedPolicies.filter((policy) => policy.kind === "procedure")

  return (
    <main className="policy-print-page min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <JsonLd breadcrumbs={[{ name: "Home", path: "/" }, { name: "Policies & Procedures", path: "/policies" }]} />
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-4 text-4xl font-bold text-foreground">Policies &amp; Procedures</h1>
        <p className="mb-10 max-w-3xl text-lg text-muted-foreground">
          Published website policies and procedures from {site.name}.
        </p>

        {[
          { heading: "Policies", entries: policyEntries },
          { heading: "Procedures", entries: procedureEntries },
        ].map(({ heading, entries }) => entries.length > 0 && (
          <section key={heading} className="mb-12" aria-labelledby={`group-${heading.toLowerCase()}`}>
            <h2 id={`group-${heading.toLowerCase()}`} className="mb-5 text-2xl font-semibold text-foreground">
              {heading}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {entries.map((policy) => (
                <Link
                  key={policy.slug}
                  href={`/policies/${policy.slug}`}
                  className="rounded-xl border bg-card p-6 transition-shadow hover:shadow-lg"
                >
                  <h3 className="mb-2 text-xl font-semibold text-foreground">{policy.title}</h3>
                  <p className="text-muted-foreground">{policy.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section className="policy-print-cta rounded-2xl bg-primary/10 p-8 text-center">
          <h2 className="mb-3 text-2xl font-semibold text-foreground">Questions about these documents?</h2>
          <p className="mb-5 text-muted-foreground">Contact Denwa Innovations for more information.</p>
          <Link href="/contact" className="inline-flex rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90">
            Contact us
          </Link>
        </section>
      </div>
    </main>
  )
}
