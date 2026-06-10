import { SiteSettings } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function MissionSection({ settings }: { settings: SiteSettings | null }) {
  const mission = getMetafieldValue(settings?.metadata?.mission_statement)
  if (!mission) return null

  return (
    <section className="container-narrow py-24 text-center">
      <span className="text-3xl text-gold">✦</span>
      <h2 className="mt-4 font-serif text-3xl md:text-4xl text-parchment">Our Mission</h2>
      <div className="section-divider" />
      <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-parchment/75">
        {mission}
      </p>
    </section>
  )
}