import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CosmicBadge from '@/components/CosmicBadge'
import { getSiteSettings } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Spirocor IPS — Insurance Holding Company',
  description:
    'Spirocor IPS is a Texas-based parent holding company for life and health insurance, handling accounting, HR, and IT so our subsidiaries can focus on protecting families.',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string
  const settings = await getSiteSettings()
  const companyName = getMetafieldValue(settings?.metadata?.company_name) || 'Spirocor IPS'

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🌙</text></svg>"
        />
        <script src="/dashboard-console-capture.js" />
              <script defer src="https://insights.cosmicinsights.dev/script.js" data-project="6a28fb76ffa7d774497ee09a"></script>
      </head>
      <body>
        <Header companyName={companyName} settings={settings} />
        <main className="min-h-screen">{children}</main>
        <Footer settings={settings} />
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}