import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CertificatesGallery } from "@/components/certificates-gallery"
import { getValidCertificates, warnAboutExpiredCertificates } from "@/lib/data/certificates"
import { site } from "@/lib/site"

export const revalidate = 86400

export function generateMetadata(): Metadata {
  const title = "Certificates"
  const description = `View current certificates published by ${site.name}.`

  return {
    title,
    description,
    alternates: { canonical: "/certificates" },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: "/certificates",
      siteName: site.name,
      images: ["/og-default.jpg"],
      locale: "en_KE",
      type: "website",
    },
  }
}

export default function CertificatesPage() {
  warnAboutExpiredCertificates()
  const visibleCertificates = getValidCertificates()
  if (visibleCertificates.length === 0) notFound()

  return (
    <main className="min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-4 text-4xl font-bold text-foreground">Certificates</h1>
        <p className="mb-10 max-w-3xl text-lg text-muted-foreground">
          Current certificates published by {site.name}.
        </p>
        <CertificatesGallery certificates={visibleCertificates} />
      </div>
    </main>
  )
}
