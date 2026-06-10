import SectionHeading from '@/components/SectionHeading'
import ServiceCard from '@/components/ServiceCard'
import { getServices } from '@/lib/cosmic'

export const metadata = {
  title: 'Services — Spirocor IPS',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <div className="container-narrow py-24">
      <SectionHeading
        eyebrow="What We Handle"
        title="Our Services"
        description="The back-office strength behind every policy sold under our umbrella."
      />
      {services.length === 0 ? (
        <p className="text-center text-parchment/60">No services available yet.</p>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </div>
  )
}