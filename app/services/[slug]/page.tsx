// app/services/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getService } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = await getService(slug)

  if (!service) notFound()

  const m = service.metadata
  const title = getMetafieldValue(m?.title) || service.title
  const icon = getMetafieldValue(m?.icon) || '✦'
  const fullDesc = getMetafieldValue(m?.full_description) || getMetafieldValue(m?.short_description)
  const image = m?.image

  return (
    <article>
      <section className="relative bg-celestial star-field py-24">
        <div className="container-narrow text-center">
          <div className="text-5xl text-gold animate-floaty">{icon}</div>
          <h1 className="mt-4 font-serif text-5xl text-parchment">{title}</h1>
          <div className="section-divider" />
        </div>
      </section>

      <div className="container-narrow py-16">
        {image?.imgix_url && (
          <img
            src={`${image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={title}
            width={800}
            height={400}
            className="mb-12 w-full rounded-2xl object-cover"
          />
        )}
        {fullDesc && (
          <div className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-parchment/80 whitespace-pre-line">
            {fullDesc}
          </div>
        )}
        <div className="mt-16 text-center">
          <Link
            href="/services"
            className="text-sm uppercase tracking-widest text-gold hover:text-gold-light"
          >
            ← Back to Services
          </Link>
        </div>
      </div>
    </article>
  )
}