import Link from 'next/link'
import { CaseStudy } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CaseStudyCard({ study }: { study: CaseStudy }) {
  const m = study.metadata
  const title = getMetafieldValue(m?.title) || study.title
  const summary = getMetafieldValue(m?.summary)
  const image = m?.featured_image
  const subsidiary = m?.related_subsidiary

  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className="card-hover group block overflow-hidden rounded-2xl border border-gold/20 bg-midnight-50"
    >
      {image?.imgix_url && (
        <div className="overflow-hidden">
          <img
            src={`${image.imgix_url}?w=900&h=520&fit=crop&auto=format,compress`}
            alt={title}
            width={450}
            height={260}
            className="h-52 w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="p-7">
        {subsidiary?.title && (
          <p className="mb-2 text-xs uppercase tracking-widest text-gold/70">
            {getMetafieldValue(subsidiary.metadata?.name) || subsidiary.title}
          </p>
        )}
        <h3 className="font-serif text-2xl text-parchment group-hover:text-gold transition-colors">
          {title}
        </h3>
        {summary && (
          <p className="mt-3 text-sm leading-relaxed text-parchment/60 line-clamp-3">{summary}</p>
        )}
      </div>
    </Link>
  )
}