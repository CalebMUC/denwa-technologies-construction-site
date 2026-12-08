export type Certificate = {
  slug: string
  title: string
  issuer: string
  number?: string
  issuedDate?: string
  validUntil?: string
  image: string
  alt: string
  pdf?: string
  published: boolean
}

export const certificates: Certificate[] = []

function isExpired(certificate: Certificate, asOf: Date) {
  if (!certificate.validUntil) return false
  const expiry = new Date(`${certificate.validUntil}T23:59:59.999Z`)
  return Number.isNaN(expiry.getTime()) || expiry < asOf
}

export function getValidCertificates(asOf = new Date()) {
  return certificates.filter((certificate) => certificate.published && !isExpired(certificate, asOf))
}

export function warnAboutExpiredCertificates(asOf = new Date()) {
  for (const certificate of certificates) {
    if (!certificate.published || !certificate.validUntil) continue
    const expiry = new Date(`${certificate.validUntil}T23:59:59.999Z`)
    if (Number.isNaN(expiry.getTime())) {
      console.warn(`Certificate omitted due to invalid expiry date: ${certificate.title} (${certificate.slug})`)
    } else if (expiry < asOf) {
      console.warn(`Expired certificate omitted: ${certificate.title} (${certificate.slug})`)
    }
  }
}
