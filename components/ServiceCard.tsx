import Link from 'next/link'
import { Service } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ServiceCard({ service }: { service: Service }) {
  const m = service.metadata
  const title = getMetafieldValue(m?.title) || service.title
  const icon = getMetafieldValue(m?.icon) || '✦'
  const desc = getMetafieldValue(m?.short_description)
  const image = m?.image

  return (
    <Link
      href={`/services/${service.slug}`}
      className="card-hover group block overflow-hidden rounded-2xl border border-gold/20 bg-midnight-50"
    >
      {image?.imgix_url && (
        <div className="overflow-hidden">
          <img
            src={`${image.imgix_url}?w=800&h=480&fit=crop&auto=format,compress`}
            alt={title}
            width={400}
            height={240}
            className="h-48 w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="p-7">
        <div className="mb-3 text-3xl text-gold">{icon}</div>
        <h3 className="font-serif text-2xl text-parchment group-hover:text-gold transition-colors">
          {title}
        </h3>
        {desc && <p className="mt-3 text-sm leading-relaxed text-parchment/60">{desc}</p>}
        <span className="mt-5 inline-block text-xs uppercase tracking-widest text-gold/70">
          Learn More →
        </span>
      </div>
    </Link>
  )
}