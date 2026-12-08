"use client"

import Image from "next/image"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import type { Certificate } from "@/lib/data/certificates"

export function CertificatesGallery({ certificates }: { certificates: Certificate[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {certificates.map((certificate) => (
        <Dialog key={certificate.slug}>
          <article className="overflow-hidden rounded-xl border bg-card">
            <DialogTrigger asChild>
              <button type="button" className="block w-full text-left" aria-label={`View ${certificate.title}`}>
                <div className="relative aspect-[4/3]">
                  <Image
                    src={certificate.image}
                    alt={certificate.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
              </button>
            </DialogTrigger>
            <div className="space-y-1 p-5">
              <h2 className="font-semibold text-foreground">{certificate.title}</h2>
              <p className="text-sm text-muted-foreground">{certificate.issuer}</p>
              {certificate.number && (
                <p className="text-sm text-muted-foreground">Number: {certificate.number}</p>
              )}
              {certificate.validUntil && (
                <p className="text-sm text-muted-foreground">
                  Valid until <time dateTime={certificate.validUntil}>{certificate.validUntil}</time>
                </p>
              )}
            </div>
          </article>
          <DialogContent className="max-w-5xl">
            <DialogHeader>
              <DialogTitle>{certificate.title}</DialogTitle>
              <DialogDescription>
                {certificate.issuer}
                {certificate.number ? ` · Number: ${certificate.number}` : ""}
              </DialogDescription>
            </DialogHeader>
            <div className="relative h-[65vh] min-h-64 w-full">
              <Image
                src={certificate.image}
                alt={certificate.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            {certificate.pdf && (
              <a
                href={certificate.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary hover:underline"
              >
                Download PDF
              </a>
            )}
          </DialogContent>
        </Dialog>
      ))}
    </div>
  )
}
