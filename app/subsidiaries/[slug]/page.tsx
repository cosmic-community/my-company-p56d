// app/subsidiaries/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getSubsidiary } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function SubsidiaryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const subsidiary = await getSubsidiary(slug)

  if (!subsidiary) notFound()

  const m = subsidiary.metadata
  const name = getMetafieldValue(m?.name) || subsidiary.title
  const desc = getMetafieldValue(m?.description)
  const domain = getMetafieldValue(m?.website_domain)
  const services = getMetafieldValue(m?.services_handled)
  const image = m?.featured_image || m?.logo

  return (
    <article>
      <section className="relative bg-celestial star-field py-24">
        <div className="container-narrow text-center">
          <span className="text-4xl text-gold animate-floaty">☽</span>
          <h1 className="mt-4 font-serif text-5xl text-parchment">{name}</h1>
          {domain && (
            <a
              href={`https://${domain.replace(/^https?:\/\//, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm uppercase tracking-widest text-gold hover:text-gold-light"
            >
              {domain} ↗
            </a>
          )}
          <div className="section-divider" />
        </div>
      </section>

      <div className="container-narrow py-16">
        {image?.imgix_url && (
          <img
            src={`${image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={name}
            width={800}
            height={400}
            className="mb-12 w-full rounded-2xl object-cover"
          />
        )}
        {desc && (
          <div className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-parchment/80 whitespace-pre-line">
            {desc}
          </div>
        )}
        {services && (
          <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-gold/20 bg-midnight-50 p-8">
            <h3 className="mb-3 font-serif text-2xl text-gold">Services We Handle</h3>
            <p className="text-parchment/75 whitespace-pre-line">{services}</p>
          </div>
        )}
        <div className="mt-16 text-center">
          <Link
            href="/subsidiaries"
            className="text-sm uppercase tracking-widest text-gold hover:text-gold-light"
          >
            ← Back to Subsidiaries
          </Link>
        </div>
      </div>
    </article>
  )
}