import Link from 'next/link'
import { SiteSettings } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function Footer({ settings }: { settings: SiteSettings | null }) {
  const m = settings?.metadata
  const companyName = getMetafieldValue(m?.company_name) || 'Spirocor IPS'
  const email = getMetafieldValue(m?.contact_email)
  const phone = getMetafieldValue(m?.phone)
  const address = getMetafieldValue(m?.address)
  const primaryDomain = getMetafieldValue(m?.primary_domain)
  const secondaryDomain = getMetafieldValue(m?.secondary_domain)

  return (
    <footer className="border-t border-gold/20 bg-midnight-50 mt-24">
      <div className="container-narrow py-16 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl text-gold">🌙</span>
            <span className="font-serif text-lg text-parchment">{companyName}</span>
          </div>
          <p className="text-sm leading-relaxed text-parchment/60">
            A Texas-based parent holding company supporting life &amp; health insurance
            subsidiaries with accounting, HR, and IT excellence.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-sm uppercase tracking-widest text-gold">Explore</h4>
          <ul className="space-y-2 text-sm text-parchment/60">
            <li><Link href="/services" className="hover:text-gold">Services</Link></li>
            <li><Link href="/subsidiaries" className="hover:text-gold">Subsidiaries</Link></li>
            <li><Link href="/team" className="hover:text-gold">Team</Link></li>
            <li><Link href="/case-studies" className="hover:text-gold">Case Studies</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm uppercase tracking-widest text-gold">Contact</h4>
          <ul className="space-y-2 text-sm text-parchment/60">
            {email && <li><a href={`mailto:${email}`} className="hover:text-gold">{email}</a></li>}
            {phone && <li>{phone}</li>}
            {address && <li>{address}</li>}
            {primaryDomain && <li className="text-gold/70">{primaryDomain}</li>}
            {secondaryDomain && <li className="text-gold/70">{secondaryDomain}</li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-gold/10 py-6 text-center text-xs text-parchment/40">
        © {new Date().getFullYear()} {companyName}. All rights reserved.
      </div>
    </footer>
  )
}