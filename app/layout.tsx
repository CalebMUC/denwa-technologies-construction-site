                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import { GoogleAnalytics } from '@next/third-parties/google'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { WhatsAppFloat } from '@/components/whatsapp-float'
import { JsonLd } from '@/components/json-ld'
import { site } from '@/lib/site'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Construction Company in Kenya',
    template: '%s | Denwa Innovations',
  },
  description: 'Denwa Innovations provides construction services in Kenya, with projects in Nyeri, Limuru and Ruiru. Contact us for project inquiries.',
  authors: [{ name: site.name, url: site.url }],
  openGraph: {
    title: 'Construction Company in Kenya | Denwa Innovations',
    description: 'Construction projects and services from Denwa Innovations in Nyeri, Limuru, Ruiru and Kenya.',
    url: site.url,
    siteName: site.name,
    images: [
      {
        url: '/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'Denwa Innovations construction project',
      },
    ],
    locale: 'en_KE',
    type: 'website',
  },
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
  metadataBase: new URL(site.url),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-KE">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Navigation />
        <JsonLd />
        {children}
        <Footer />
        <WhatsAppFloat />
        <Analytics />
        {process.env.NEXT_PUBLIC_GA_ID ? (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        ) : null}
      </body>
    </html>
  )
}
