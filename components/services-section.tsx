import Link from "next/link"
import { Building2, Factory, Hammer, Home, School, Wrench } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { services } from "@/lib/data/services"

const serviceIcons = {
  home: Home,
  building: Building2,
  factory: Factory,
  school: School,
  wrench: Wrench,
  hammer: Hammer,
}

export function ServicesSection() {
  return (
    <section id="services" className="relative overflow-hidden bg-white py-16">
      <div className="absolute inset-0 bg-grid-black/[0.02] bg-grid-16" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-2xl font-bold leading-tight text-foreground md:text-3xl lg:text-4xl">
            Our Construction <span className="text-primary">Services</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Explore construction services offered by Denwa Innovations in Kenya.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = serviceIcons[service.icon]
            return (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group">
                <Card className="h-full border-0 bg-white/80 shadow-lg transition-shadow hover:shadow-xl">
                  <CardContent className="flex h-full flex-col items-center p-6 text-center">
                    <div className="mb-4 rounded-xl bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary/20">
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="mb-3 text-xl font-bold text-foreground group-hover:text-primary">{service.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
