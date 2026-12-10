import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CalendarDays, Clock, RefreshCw } from "lucide-react"
import { ArticleShare } from "@/components/article-share"
import { JsonLd } from "@/components/json-ld"
import { getArticleBySlug, getPublishedArticles } from "@/lib/data/articles"
import { site } from "@/lib/site"

type ArticlePageProps = { params: { slug: string } }

export function generateStaticParams() {
  return getPublishedArticles().map((article) => ({ slug: article.slug }))
}

export function generateMetadata({ params }: ArticlePageProps): Metadata {
  const article = getArticleBySlug(params.slug)
  if (!article) return {}
  const path = `/blog/${article.slug}`
  return {
    title: article.seoTitle,
    description: article.metaDescription,
    keywords: [article.focusKeyword, ...article.tags],
    alternates: { canonical: path },
    openGraph: {
      title: `${article.title} | ${site.name}`,
      description: article.metaDescription,
      url: path,
      siteName: site.name,
      images: [
        {
          url: article.featuredImage,
          width: 1200,
          height: 800,
          alt: `${article.title} - ${site.name}`,
        },
      ],
      locale: "en_KE",
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author],
      section: article.category,
      tags: article.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.metaDescription,
      images: [article.featuredImage],
    },
  }
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`))
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticleBySlug(params.slug)
  if (!article) notFound()

  const path = `/blog/${article.slug}`
  const tableOfContents = article.sections.filter(
    (section) => section.type === "heading" && section.level === 2,
  )
  const relatedArticles = getPublishedArticles()
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3)
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.metaDescription,
    keywords: [article.focusKeyword, ...article.tags].join(", "),
    articleSection: article.category,
    author: {
      "@type": "Organization",
      name: article.author,
      url: site.url,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/Logo/denwainnovation.jpg`,
      },
    },
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    image: [`${site.url}${article.featuredImage}`],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${site.url}${path}`,
    },
  }

  return (
    <main className="min-h-screen pt-20">
      <JsonLd
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: article.title, path },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <header className="bg-slate-50 px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16">
        <div className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-[#246748]">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-[#246748]">Blog</Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-700">{article.category}</span>
          </nav>
          <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-orange-800">
            {article.category}
          </span>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight text-[#11194d] sm:text-5xl">{article.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{article.excerpt}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-600">
            <span className="font-semibold text-[#246748]">{article.author}</span>
            <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" />Published {formatDate(article.publishedAt)}</span>
            <span className="inline-flex items-center gap-2"><RefreshCw className="h-4 w-4" />Updated {formatDate(article.updatedAt)}</span>
            <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4" />{article.readingTime} min read</span>
          </div>
        </div>
      </header>

      <div className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <article className="mx-auto max-w-5xl">
          <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src={article.featuredImage}
              alt={`${article.title} - residential construction project`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>

          <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,760px)]">
            <aside className="lg:sticky lg:top-28 lg:h-fit">
              <nav aria-label="Table of contents" className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <h2 className="text-sm font-bold uppercase tracking-wide text-[#11194d]">On this page</h2>
                <ol className="mt-4 space-y-2">
                  {tableOfContents.map((section) => {
                    if (section.type !== "heading") return null
                    return (
                      <li key={section.id}>
                        <a href={`#${section.id}`} className="text-sm leading-6 text-slate-600 hover:text-[#246748]">
                          {section.text.replace(/^\d+\.\s*/, "")}
                        </a>
                      </li>
                    )
                  })}
                </ol>
              </nav>
            </aside>

            <div className="min-w-0">
              <div className="mb-8 flex items-center justify-between border-b border-slate-200 pb-5">
                <span className="text-sm font-semibold text-slate-500">Share this guide</span>
                <ArticleShare title={article.title} />
              </div>

              <div className="article-content">
                {article.sections.map((section, index) => {
                  if (section.type === "heading") {
                    const HeadingTag = section.level === 2 ? "h2" : "h3"
                    return (
                      <HeadingTag
                        key={`${section.id}-${index}`}
                        id={section.id}
                        className={
                          section.level === 2
                            ? "mb-5 mt-12 scroll-mt-28 text-3xl font-bold text-[#11194d]"
                            : "mb-3 mt-8 scroll-mt-28 text-xl font-bold text-[#246748]"
                        }
                      >
                        {section.text}
                      </HeadingTag>
                    )
                  }
                  if (section.type === "paragraph") {
                    return <p key={index} className="mb-5 text-[17px] leading-8 text-slate-700">{section.text}</p>
                  }
                  if (section.type === "list") {
                    const ListTag = section.ordered ? "ol" : "ul"
                    return (
                      <ListTag
                        key={index}
                        className={`mb-6 space-y-2 pl-6 text-[17px] leading-8 text-slate-700 ${section.ordered ? "list-decimal" : "list-disc"}`}
                      >
                        {section.items.map((item) => <li key={item}>{item}</li>)}
                      </ListTag>
                    )
                  }
                  return (
                    <div key={index} className="my-8 overflow-x-auto rounded-xl border border-slate-200">
                      <table className="w-full min-w-[620px] border-collapse text-left">
                        <thead className="bg-[#11194d] text-white">
                          <tr>
                            {section.headers.map((header) => <th key={header} className="px-4 py-3 text-sm">{header}</th>)}
                          </tr>
                        </thead>
                        <tbody>
                          {section.rows.map((row, rowIndex) => (
                            <tr key={rowIndex} className="border-t border-slate-200 odd:bg-slate-50">
                              {row.map((cell, cellIndex) => (
                                <td key={cellIndex} className="px-4 py-3 text-sm leading-6 text-slate-700">{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )
                })}
              </div>

              <section className="mt-12 rounded-2xl bg-[#246748] p-6 text-white sm:p-8" aria-labelledby="article-cta">
                <h2 id="article-cta" className="text-2xl font-bold">Ready to plan your construction budget?</h2>
                <p className="mt-3 leading-7 text-green-50">
                  Discuss your drawings, site conditions and preferred specifications with the Denwa Innovations team.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/contact" className="rounded-full bg-orange-600 px-5 py-3 text-sm font-bold text-white hover:bg-orange-700">
                    Request a Quotation
                  </Link>
                  <Link href="/contact" className="rounded-full border border-white/50 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">
                    Contact Us
                  </Link>
                </div>
              </section>
            </div>
          </div>
        </article>
      </div>

      {relatedArticles.length > 0 && (
        <section className="border-t bg-slate-50 px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="related-heading">
          <div className="mx-auto max-w-5xl">
            <h2 id="related-heading" className="mb-6 text-2xl font-bold text-[#11194d]">Related articles</h2>
            <div className="grid gap-5 md:grid-cols-3">
              {relatedArticles.map((item) => (
                <Link key={item.slug} href={`/blog/${item.slug}`} className="rounded-xl border bg-white p-5 hover:border-green-700">
                  <span className="text-xs font-bold uppercase text-orange-700">{item.category}</span>
                  <h3 className="mt-2 font-bold text-[#11194d]">{item.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
