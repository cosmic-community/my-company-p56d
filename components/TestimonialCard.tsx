import { Testimonial } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const m = testimonial.metadata
  const name = getMetafieldValue(m?.name) || testimonial.title
  const roleCompany = getMetafieldValue(m?.role_company)
  const quote = getMetafieldValue(m?.quote)
  const photo = m?.photo

  return (
    <figure className="rounded-2xl border border-gold/20 bg-midnight-50 p-8">
      <div className="mb-4 text-4xl leading-none text-gold/50">“</div>
      {quote && (
        <blockquote className="text-lg font-light italic leading-relaxed text-parchment/85">
          {quote}
        </blockquote>
      )}
      <figcaption className="mt-6 flex items-center gap-4">
        {photo?.imgix_url ? (
          <img
            src={`${photo.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
            alt={name}
            width={60}
            height={60}
            className="h-14 w-14 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-midnight-100 text-gold">
            ☽
          </div>
        )}
        <div>
          <p className="font-serif text-lg text-parchment">{name}</p>
          {roleCompany && <p className="text-sm text-gold/70">{roleCompany}</p>}
        </div>
      </figcaption>
    </figure>
  )
}