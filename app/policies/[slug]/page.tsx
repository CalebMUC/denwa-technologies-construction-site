import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { JsonLd } from "@/components/json-ld"
import { policies } from "@/lib/data/policies"
import { site } from "@/lib/site"

type PolicyPageProps = { params: { slug: string } }

const publishedPolicies = policies.filter((policy) => policy.published)

export function generateStaticParams() {
  return publishedPolicies.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: PolicyPageProps): Metadata {
  const policy = publishedPolicies.find((item) => item.slug === params.slug)
  if (!policy) return {}

  const title = policy.title
  const description = policy.summary
  const path = `/policies/${policy.slug}`

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      images: ["/og-default.jpg"],
      locale: "en_KE",
      type: "article",
    },
  }
}

export default function PolicyPage({ params }: PolicyPageProps) {
  const policy = publishedPolicies.find((item) => item.slug === params.slug)
  if (!policy) notFound()

  return (
    <main className="policy-print-page min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-4xl">
        <JsonLd
          breadcrumbs={[
            { name: "Home", path: "/" },
            { name: "Policies & Procedures", path: "/policies" },
            { name: policy.title, path: `/policies/${policy.slug}` },
          ]}
        />
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
          <Link href="/policies" className="hover:text-foreground">Policies &amp; Procedures</Link>
          <span aria-hidden="true"> / </span>
          <span>{policy.title}</span>
        </nav>
        <p className="mb-2 text-sm font-medium uppercase tracking-wide text-primary">
          {policy.kind === "policy" ? "Policy" : "Procedure"}
        </p>
        <h1 className="mb-4 text-4xl font-bold text-foreground">{policy.title}</h1>
        <p className="mb-6 text-lg text-muted-foreground">{policy.summary}</p>

        {(policy.version || policy.effectiveDate || policy.reviewDate || policy.pdf) && (
          <div className="mb-10 flex flex-wrap gap-x-6 gap-y-2 border-y py-4 text-sm text-muted-foreground">
            {policy.version && <span>Version: {policy.version}</span>}
            {policy.effectiveDate && (
              <span>Effective: <time dateTime={policy.effectiveDate}>{policy.effectiveDate}</time></span>
            )}
            {policy.reviewDate && (
              <span>Review date: <time dateTime={policy.reviewDate}>{policy.reviewDate}</time></span>
            )}
            {policy.pdf && (
              <a href={policy.pdf} download className="font-medium text-primary hover:underline">
                Download PDF
              </a>
            )}
          </div>
        )}

        <div className="space-y-8">
          {policy.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-3 text-2xl font-semibold text-foreground">{section.heading}</h2>
              <div className="space-y-3 leading-relaxed text-muted-foreground">
                {section.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </div>
            </section>
          ))}
        </div>

        <section className="policy-print-cta mt-16 rounded-2xl bg-primary/10 p-8 text-center">
          <h2 className="mb-3 text-2xl font-semibold text-foreground">Need more information?</h2>
          <p className="mb-5 text-muted-foreground">Contact Denwa Innovations with your question.</p>
          <Link href="/contact" className="inline-flex rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90">
            Contact us
          </Link>
        </section>
      </article>
    </main>
  )
}
