import Link from 'next/link'
import { Subsidiary } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function SubsidiaryCard({ subsidiary }: { subsidiary: Subsidiary }) {
  const m = subsidiary.metadata
  const name = getMetafieldValue(m?.name) || subsidiary.title
  const desc = getMetafieldValue(m?.description)
  const domain = getMetafieldValue(m?.website_domain)
  const image = m?.featured_image || m?.logo

  return (
    <Link
      href={`/subsidiaries/${subsidiary.slug}`}
      className="card-hover group block overflow-hidden rounded-2xl border border-gold/20 bg-midnight-50"
    >
      {image?.imgix_url && (
        <div className="overflow-hidden">
          <img
            src={`${image.imgix_url}?w=900&h=520&fit=crop&auto=format,compress`}
            alt={name}
            width={450}
            height={260}
            className="h-52 w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="p-7">
        <h3 className="font-serif text-2xl text-parchment group-hover:text-gold transition-colors">
          {name}
        </h3>
        {domain && (
          <p className="mt-1 text-xs uppercase tracking-widest text-gold/70">{domain}</p>
        )}
        {desc && (
          <p className="mt-3 text-sm leading-relaxed text-parchment/60 line-clamp-3">{desc}</p>
        )}
      </div>
    </Link>
  )
}