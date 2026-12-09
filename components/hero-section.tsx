"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"
import { GetQuoteModal } from "./get-quote-modal"
import Image from "next/image"
import { site, yearsInBusiness } from "@/lib/site"
import { trackClickCall } from "@/lib/track"

export function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-24 pb-16">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/hero.webp"
          alt="Construction site with cranes and buildings"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Softer gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/60 via-gray-900/40 to-gray-900/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center mt-8">
        <div className="space-y-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight font-inter tracking-tight drop-shadow-[0_3px_6px_rgba(0,0,0,0.6)]">
            <span className="text-orange-400">Denwa Innovations</span>
            <br />
            {/* Construction Company in Nyeri, Limuru &amp; Ruiru, Kenya */}
            Construction Company in Kenya.
          </h1>

          <div className="flex justify-center">
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full"></div>
          </div>

          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed font-medium">
            Building your dreams with precision, quality, and {yearsInBusiness}+ years of experience.
            From concept to completion, we deliver excellence.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-4">
            <GetQuoteModal>
              <Button
                size="lg"
                className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-10 py-4 text-base font-semibold rounded-2xl shadow-2xl hover:shadow-orange-500/25 transition-all duration-300 hover:scale-105 group"
              >
                Get Free Quote
                <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </GetQuoteModal>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-white/30 text-white hover:bg-white/10 bg-white/5 backdrop-blur-sm px-10 py-4 text-base font-semibold rounded-2xl hover:scale-105 transition-all duration-300"
            >
              <a href="tel:+254717671843" onClick={trackClickCall}>
                <Phone className="mr-3 h-5 w-5" />
                +254 717 671 843
              </a>
            </Button>
          </div>

          <div className="pt-12">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-white/80">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-orange-400 font-inter">{site.projectsCompleted}+</div>
                <div className="text-sm font-medium">Projects Completed</div>
              </div>
              <div className="hidden sm:block w-px h-8 bg-white/20"></div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-orange-400 font-inter">
                  {yearsInBusiness}+
                </div>
                <div className="text-sm font-medium">Years Experience</div>
              </div>
              {site.ncaRegistrationNumber && (
                <>
                  <div className="hidden sm:block w-px h-8 bg-white/20"></div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-orange-400 font-inter">NCA {site.ncaRegistrationNumber}</div>
                    <div className="text-sm font-medium">Registration</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade (reduced height to prevent text cover) */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white via-white/40 to-transparent"></div>
    </section>
  )
}
