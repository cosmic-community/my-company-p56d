import SectionHeading from '@/components/SectionHeading'
import TestimonialCard from '@/components/TestimonialCard'
import { getTestimonials } from '@/lib/cosmic'

export const metadata = {
  title: 'Testimonials — Spirocor IPS',
}

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials()

  return (
    <div className="container-narrow py-24">
      <SectionHeading
        eyebrow="Kind Words"
        title="Testimonials"
        description="The voices of those we've had the honor to serve."
      />
      {testimonials.length === 0 ? (
        <p className="text-center text-parchment/60">No testimonials available yet.</p>
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      )}
    </div>
  )
}