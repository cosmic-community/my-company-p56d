import Link from 'next/link'
import Hero from '@/components/Hero'
import MissionSection from '@/components/MissionSection'
import SectionHeading from '@/components/SectionHeading'
import ServiceCard from '@/components/ServiceCard'
import SubsidiaryCard from '@/components/SubsidiaryCard'
import TestimonialCard from '@/components/TestimonialCard'
import {
  getSiteSettings,
  getServices,
  getSubsidiaries,
  getTestimonials,
} from '@/lib/cosmic'

export default async function HomePage() {
  const [settings, services, subsidiaries, testimonials] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getSubsidiaries(),
    getTestimonials(),
  ])

  return (
    <>
      <Hero settings={settings} />
      <MissionSection settings={settings} />

      {services.length > 0 && (
        <section className="container-narrow py-20">
          <SectionHeading
            eyebrow="What We Handle"
            title="Services"
            description="Accounting, HR, and IT handled with precision — so our subsidiaries can focus on protecting families."
          />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 3).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="text-sm uppercase tracking-widest text-gold hover:text-gold-light"
            >
              View All Services →
            </Link>
          </div>
        </section>
      )}

      {subsidiaries.length > 0 && (
        <section className="bg-midnight-50/40 py-20">
          <div className="container-narrow">
            <SectionHeading
              eyebrow="Under Our Umbrella"
              title="Subsidiaries"
              description="Independent agents and brands resolving to their own domains, backed by our shared services."
            />
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {subsidiaries.slice(0, 3).map((sub) => (
                <SubsidiaryCard key={sub.id} subsidiary={sub} />
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link
                href="/subsidiaries"
                className="text-sm uppercase tracking-widest text-gold hover:text-gold-light"
              >
                View All Subsidiaries →
              </Link>
            </div>
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="container-narrow py-20">
          <SectionHeading eyebrow="Kind Words" title="Testimonials" />
          <div className="grid gap-8 md:grid-cols-2">
            {testimonials.slice(0, 2).map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}