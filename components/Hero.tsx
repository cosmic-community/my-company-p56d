import Link from 'next/link'
import { SiteSettings } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function Hero({ settings }: { settings: SiteSettings | null }) {
  const m = settings?.metadata
  const companyName = getMetafieldValue(m?.company_name) || 'Spirocor IPS'
  const tagline = getMetafieldValue(m?.tagline) || 'Guardians of Your Legacy'
  const heroImage = m?.hero_image

  return (
    <section className="relative overflow-hidden bg-celestial star-field">
      {heroImage?.imgix_url && (
        <div className="absolute inset-0">
          <img
            src={`${heroImage.imgix_url}?w=2400&h=1400&fit=crop&auto=format,compress`}
            alt={companyName}
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-midnight/70 via-midnight/80 to-midnight" />
        </div>
      )}

      <div className="container-narrow relative py-32 md:py-44 text-center">
        <div className="mb-6 flex justify-center">
          <span className="text-5xl text-gold animate-floaty">☽</span>
        </div>
        <p className="mb-4 text-xs uppercase tracking-[0.4em] text-gold/80 animate-shimmer">
          Texas Insurance Holding Company
        </p>
        <h1 className="font-serif text-5xl md:text-7xl leading-tight text-parchment">
          {companyName}
        </h1>
        <div className="section-divider" />
        <p className="mx-auto max-w-2xl text-lg md:text-xl font-light text-parchment/80">
          {tagline}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/subsidiaries"
            className="rounded-full border border-gold bg-gold px-8 py-3 text-sm uppercase tracking-widest text-midnight transition-all hover:bg-gold-light"
          >
            Our Subsidiaries
          </Link>
          <Link
            href="/services"
            className="rounded-full border border-gold/50 px-8 py-3 text-sm uppercase tracking-widest text-gold transition-all hover:border-gold hover:bg-gold/10"
          >
            What We Handle
          </Link>
        </div>
      </div>
    </section>
  )
}