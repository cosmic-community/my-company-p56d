'use client'

import Link from 'next/link'
import { useState } from 'react'
import { SiteSettings } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface HeaderProps {
  companyName: string
  settings: SiteSettings | null
}

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/subsidiaries', label: 'Subsidiaries' },
  { href: '/team', label: 'Team' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/testimonials', label: 'Testimonials' },
]

export default function Header({ companyName, settings }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const logo = settings?.metadata?.logo

  return (
    <header className="sticky top-0 z-40 border-b border-gold/20 bg-midnight/90 backdrop-blur-md">
      <div className="container-narrow flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          {logo?.imgix_url ? (
            <img
              src={`${logo.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
              alt={companyName}
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
            />
          ) : (
            <span className="text-2xl text-gold">🌙</span>
          )}
          <span className="font-serif text-xl tracking-wide text-parchment">
            {companyName}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm uppercase tracking-widest text-parchment/70 transition-colors hover:text-gold"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          className="md:hidden text-gold"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? (
              <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-gold/20 bg-midnight px-6 pb-4">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm uppercase tracking-widest text-parchment/70 hover:text-gold"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}