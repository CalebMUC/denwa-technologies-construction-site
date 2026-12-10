"use client"

import Link from "next/link"
import { MapPin, Phone, Mail, Building2 } from "lucide-react"
import { site } from "@/lib/site"
import { getValidCertificates } from "@/lib/data/certificates"
import { services } from "@/lib/data/services"
import { policies } from "@/lib/data/policies"
import { trackClickCall } from "@/lib/track"

const socialLinks = [
  { key: "facebook", href: site.socials.facebook },
  { key: "instagram", href: site.socials.instagram },
  { key: "linkedin", href: site.socials.linkedin },
  { key: "twitter", href: site.socials.twitter },
].filter((social): social is { key: string; href: string } => Boolean(social.href))

export function Footer() {
  const companyLinks = [
    { label: "About Us", href: "/#about" },
    { label: "Our Projects", href: "/projects" },
    { label: "Construction Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
    ...(policies.some((policy) => policy.published)
      ? [{ label: "Policies & Procedures", href: "/policies" }]
      : []),
    ...(getValidCertificates().length > 0
      ? [{ label: "Certificates", href: "/certificates" }]
      : []),
  ]

  return (
    <footer className="print-hidden relative overflow-hidden bg-gray-900">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800" />
      <div className="relative z-10 mx-auto max-w-6xl px-8 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-700">
                <Building2 className="h-5 w-5 text-white" />
              </span>
              <span className="text-xl font-bold text-white">{site.name}</span>
            </Link>
            <p className="mb-6 max-w-md text-sm leading-relaxed text-gray-300">
              Construction and landscaping projects in Kenya. Established in {site.foundedYear}.
            </p>
            <div className="mb-6 space-y-3">
              {site.address && (
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 flex-shrink-0 text-orange-500" />
                  <span className="text-sm text-gray-300">{site.address}</span>
                </div>
              )}
              {site.ncaRegistrationNumber && (
                <p className="text-sm text-gray-300">NCA registration: {site.ncaRegistrationNumber}</p>
              )}
              <a href={`tel:${site.phone}`} onClick={trackClickCall} className="flex items-center gap-3 text-sm text-gray-300 hover:text-white">
                <Phone className="h-4 w-4 flex-shrink-0 text-orange-500" />
                {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-sm text-gray-300 hover:text-white">
                <Mail className="h-4 w-4 flex-shrink-0 text-orange-500" />
                {site.email}
              </a>
            </div>
            {socialLinks.length > 0 && (
              <div className="flex space-x-4">
                {socialLinks.map((social) => {
                  return (
                    <a
                      key={social.key}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.key}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-800 transition-colors hover:bg-orange-600"
                    >
                      <span className="text-xs capitalize text-gray-300">{social.key}</span>
                    </a>
                  )
                })}
              </div>
            )}
          </div>

          <div>
            <h2 className="mb-6 font-semibold text-white">Our Services</h2>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="text-sm text-gray-400 transition-colors hover:text-orange-400">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-6 font-semibold text-white">Company</h2>
            <ul className="space-y-3">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-gray-400 transition-colors hover:text-orange-400">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-8 md:flex-row">
          <p className="text-sm text-gray-400">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <Link href="/contact" className="text-sm text-gray-400 transition-colors hover:text-gray-300">
            Contact Denwa Innovations
          </Link>
        </div>
      </div>
      <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-orange-600 via-orange-500 to-orange-600" />
    </footer>
  )
}
