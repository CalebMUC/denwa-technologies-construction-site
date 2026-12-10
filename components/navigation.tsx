"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, MessageCircle, X } from "lucide-react"
import { site } from "@/lib/site"
import { trackClickWhatsApp } from "@/lib/track"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const whatsappUrl = `https://wa.me/${site.phone.replace(/\D/g, "")}`
  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }
  const linkClass = (href: string) =>
    `text-[15px] font-medium transition-colors ${
      isActive(href) ? "text-[#246748]" : "text-[#11194d] hover:text-[#246748]"
    }`
  const mobileLinkClass = (href: string) =>
    `block rounded-md px-3 py-2.5 text-sm font-medium ${
      isActive(href) ? "bg-green-50 text-[#246748]" : "text-[#11194d] hover:bg-slate-50"
    }`

  return (
    <nav aria-label="Main navigation" className="print-hidden fixed inset-x-0 top-0 z-50 border-b border-slate-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between lg:h-[88px]">
          <a href="/" className="flex shrink-0 items-center gap-4" aria-label="Denwa Innovations home">
            <Image
              src="/Logo/denwainnovation.jpg"
              alt="Denwa Innovations Ltd"
              width={485}
              height={485}
              priority
              className="h-14 w-14 object-contain"
            />
            <span className="h-10 w-px bg-orange-500" />
            <span className="flex flex-col text-sm font-bold uppercase leading-tight tracking-wide text-[#246748]">
              <span>Denwa Innovations</span>
              <span>Construction Company</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center lg:flex">
            <div className="flex items-center gap-5 xl:gap-7">
              <a href="/" className={linkClass("/")}>
                Home
              </a>
              <a href="/#about" className="text-[15px] font-medium text-[#11194d] transition-colors hover:text-[#246748]">
                About
              </a>
              <a href="/services" className="text-[15px] font-medium text-[#11194d] transition-colors hover:text-[#246748]">
                Services
              </a>
              <a href="/projects" className="text-[15px] font-medium text-[#11194d] transition-colors hover:text-[#246748]">
                Projects
              </a>
              <a href="/blog" className={linkClass("/blog")}>
                Blog
              </a>
              <a href="/#testimonials" className="text-[15px] font-medium text-[#11194d] transition-colors hover:text-[#246748]">
                Testimonials
              </a>
              <a href="/contact" className="text-[15px] font-medium text-[#11194d] transition-colors hover:text-[#246748]">
                Contact
              </a>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackClickWhatsApp}
              className="ml-7 inline-flex h-14 items-center gap-3 rounded-full bg-[#246748] px-7 text-sm font-medium text-white shadow-lg shadow-green-950/10 transition hover:-translate-y-0.5 hover:bg-[#1d573d]"
            >
              <span>Need Help? Talk To Us</span>
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="border-t border-slate-100 pb-4 pt-3 lg:hidden">
            <div className="space-y-1">
              <a href="/" className={mobileLinkClass("/")} onClick={() => setIsOpen(false)}>
                Home
              </a>
              <a href="/#about" className="block rounded-md px-3 py-2.5 text-sm font-medium text-[#11194d] hover:bg-slate-50" onClick={() => setIsOpen(false)}>
                About
              </a>
              <a href="/services" className="block rounded-md px-3 py-2.5 text-sm font-medium text-[#11194d] hover:bg-slate-50" onClick={() => setIsOpen(false)}>
                Services
              </a>
              <a href="/projects" className={mobileLinkClass("/projects")} onClick={() => setIsOpen(false)}>
                Projects
              </a>
              <a href="/blog" className={mobileLinkClass("/blog")} onClick={() => setIsOpen(false)}>
                Blog
              </a>
              <a href="/#testimonials" className="block rounded-md px-3 py-2.5 text-sm font-medium text-[#11194d] hover:bg-slate-50" onClick={() => setIsOpen(false)}>
                Testimonials
              </a>
              <a href="/contact" className="block rounded-md px-3 py-2.5 text-sm font-medium text-[#11194d] hover:bg-slate-50" onClick={() => setIsOpen(false)}>
                Contact
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackClickWhatsApp()
                  setIsOpen(false)
                }}
                className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#246748] px-5 text-sm font-medium text-white shadow-md transition hover:bg-[#1d573d]"
              >
                <span>Need Help? Talk To Us</span>
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
