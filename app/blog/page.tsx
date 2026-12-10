import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CalendarDays, Clock } from "lucide-react"
import { articleCategories, getPublishedArticles } from "@/lib/data/articles"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Construction Insights & Guides",
  description:
    "Practical construction advice, industry insights, cost guides and expert information to help you make informed building decisions in Kenya.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Construction Insights & Guides",
    description:
      "Practical construction advice, industry insights, cost guides and expert information to help you make informed building decisions in Kenya.",
    url: "/blog",
    siteName: site.name,
    images: ["/og-default.jpg"],
    locale: "en_KE",
    type: "website",
  },
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`))
}

export default function BlogPage({ searchParams }: { searchParams?: { category?: string } }) {
  const published = getPublishedArticles()
  const selectedCategory = searchParams?.category
  const filtered = selectedCategory
    ? published.filter((article) => article.category === selectedCategory)
    : published
  const featured = published.find((article) => article.featured) ?? published[0]

  return (
    <main className="min-h-screen pt-20">
      <section className="relative overflow-hidden bg-[#11194d] px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-24">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.webp"
            alt="Construction team delivering a building project in Kenya"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-20"
          />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-orange-400">Denwa Insights</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">Construction Insights &amp; Guides</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200">
            Practical construction advice, industry insights, cost guides and expert information to help you make informed building decisions in Kenya.
          </p>
        </div>
      </section>

      {featured && (
        <section className="px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="featured-heading">
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-orange-700">Featured article</p>
            <article className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[1.15fr_1fr]">
              <div className="relative min-h-72 lg:min-h-[430px]">
                <Image
                  src={featured.featuredImage}
                  alt="Three-bedroom residential construction project in Kenya"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-10">
                <span className="mb-4 w-fit rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-800">
                  {featured.category}
                </span>
                <h2 id="featured-heading" className="text-3xl font-bold leading-tight text-[#11194d]">
                  {featured.title}
                </h2>
                <p className="mt-4 leading-7 text-slate-600">{featured.excerpt}</p>
                <div className="mt-6 flex flex-wrap gap-5 text-sm text-slate-500">
                  <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" />{formatDate(featured.publishedAt)}</span>
                  <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4" />{featured.readingTime} min read</span>
                </div>
                <Link
                  href={`/blog/${featured.slug}`}
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#246748] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#1d573d]"
                >
                  Read Article <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </div>
        </section>
      )}

      <section className="border-y border-slate-100 bg-slate-50 px-4 py-8 sm:px-6 lg:px-8" aria-label="Blog categories">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-2">
          <Link
            href="/blog"
            className={`rounded-full px-4 py-2 text-sm font-semibold ${!selectedCategory ? "bg-[#246748] text-white" : "border border-slate-200 bg-white text-[#11194d]"}`}
          >
            All articles
          </Link>
          {articleCategories.map((category) => (
            <Link
              key={category}
              href={`/blog?category=${encodeURIComponent(category)}`}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                selectedCategory === category ? "bg-[#246748] text-white" : "border border-slate-200 bg-white text-[#11194d] hover:border-green-700"
              }`}
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="latest-heading">
        <div className="mx-auto max-w-6xl">
          <h2 id="latest-heading" className="mb-8 text-3xl font-bold text-[#11194d]">
            {selectedCategory ? `${selectedCategory} Articles` : "Latest Articles"}
          </h2>
          {filtered.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((article) => (
                <article key={article.id} className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg">
                  <Link href={`/blog/${article.slug}`} className="relative block aspect-[16/10] overflow-hidden">
                    <Image
                      src={article.featuredImage}
                      alt={`${article.title} - Denwa Innovations`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-5">
                    <span className="text-xs font-bold uppercase tracking-wide text-orange-700">{article.category}</span>
                    <h3 className="mt-3 text-xl font-bold leading-snug text-[#11194d]">
                      <Link href={`/blog/${article.slug}`} className="hover:text-[#246748]">{article.title}</Link>
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{article.excerpt}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                      <span>{formatDate(article.publishedAt)}</span>
                      <span>{article.readingTime} min read</span>
                    </div>
                    <Link href={`/blog/${article.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#246748]">
                      Read More <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 p-8 text-slate-600">
              No articles have been published in this category yet.
            </p>
          )}
        </div>
      </section>

      <section className="bg-[#246748] px-4 py-16 text-white sm:px-6 lg:px-8" aria-labelledby="blog-cta-heading">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 id="blog-cta-heading" className="text-3xl font-bold">Planning Your Next Construction Project?</h2>
            <p className="mt-3 max-w-2xl leading-7 text-green-50">
              Let Denwa Innovations help you plan and execute your construction project with professional guidance and quality workmanship.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full bg-orange-600 px-6 py-3 text-sm font-bold text-white hover:bg-orange-700">
              Request a Quotation
            </Link>
            <Link href="/contact" className="rounded-full border border-white/50 px-6 py-3 text-sm font-bold text-white hover:bg-white/10">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
