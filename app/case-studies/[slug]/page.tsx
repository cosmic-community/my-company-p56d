// app/case-studies/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCaseStudy } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const study = await getCaseStudy(slug)

  if (!study) notFound()

  const m = study.metadata
  const title = getMetafieldValue(m?.title) || study.title
  const summary = getMetafieldValue(m?.summary)
  const content = getMetafieldValue(m?.content)
  const image = m?.featured_image
  const subsidiary = m?.related_subsidiary

  return (
    <article>
      <section className="relative bg-celestial star-field py-24">
        <div className="container-narrow text-center">
          {subsidiary?.title && (
            <p className="mb-3 text-xs uppercase tracking-widest text-gold/80">
              {getMetafieldValue(subsidiary.metadata?.name) || subsidiary.title}
            </p>
          )}
          <h1 className="font-serif text-5xl text-parchment">{title}</h1>
          <div className="section-divider" />
          {summary && (
            <p className="mx-auto max-w-2xl text-lg font-light text-parchment/75">{summary}</p>
          )}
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
        {content && (
          <div className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-parchment/80 whitespace-pre-line">
            {content}
          </div>
        )}
        {subsidiary?.slug && (
          <div className="mx-auto mt-12 max-w-3xl text-center">
            <Link
              href={`/subsidiaries/${subsidiary.slug}`}
              className="inline-block rounded-full border border-gold/50 px-6 py-2 text-sm uppercase tracking-widest text-gold hover:bg-gold/10"
            >
              About {getMetafieldValue(subsidiary.metadata?.name) || subsidiary.title}
            </Link>
          </div>
        )}
        <div className="mt-16 text-center">
          <Link
            href="/case-studies"
            className="text-sm uppercase tracking-widest text-gold hover:text-gold-light"
          >
            ← Back to Case Studies
          </Link>
        </div>
      </div>
    </article>
  )
}