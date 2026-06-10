# Spirocor IPS Holding Company

![App Preview](https://imgix.cosmicjs.com/bcf7f130-6490-11f1-90e0-f3b2a742330f-autopilot-photo-1507003211169-0a1dd7228f2d-1781070823348.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A sophisticated, astrologically-themed parent holding company website for a Texas-based Life & Health Insurance group. Built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com), this site presents the holding company's mission, subsidiaries, services, team, case studies, and testimonials with a refined, earthly-feminine "Moon Goddess" aesthetic of muted golds, deep midnight tones, and celestial accents.

## Features

- 🌙 **Moon Goddess Aesthetic** — Celestial design with muted gold, midnight, and parchment tones
- 🏛️ **Parent Holding Company Structure** — Subsidiaries section that points to other domains for resolution
- 🛡️ **Services Showcase** — Accounting, HR, and IT services that free subsidiaries to focus on selling insurance
- 👥 **Team Members** — With astrological signs, photos, and bios
- 📈 **Case Studies** — Detailed success stories linked to subsidiaries
- 💬 **Testimonials** — Client quotes with photos
- ⚙️ **Dynamic Site Settings** — Company name, tagline, domains, contact info managed in Cosmic
- 📱 **Fully Responsive** — Beautiful on every device

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a28fb77ffa7d774497ee09c&clone_repository=6a28fcafffa7d774497ee11f)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a professional services company with services offered, team members (including photos and bios), case studies, and client testimonials.
>
> User instructions: A parent holding company website for startup Life and Health Insurance company based and operating in Texas. I need the domains to point to this website. I have purchased the domains SPIROCORIPS.COM and SPIROCORIPS.NET. This website should be a parent holding company for a new . It is a Holding Company for a life and health insurance, independant agent. It should point to other domains for resolution. This parent holding company will take over the accounting, HR, and IT tasks and allow the subsidiary to focus on selling insurance.
>
> The user is rebuilding an existing website and provided these design notes: Use the Moon Goddess. Incorporate Astrological theme and play with the muted colors from the image. Ignore the pink and white flower, that was a mistake. This website should be simple but a tiny bit flashy after all this is a girls legacy to her family. Feel free to make it earthly feminine. If you need a reference think sophisticated seduction. This needs to remain professional, it is the parent holding company.. Factor these preferences into the content structure."

### Code Generation Prompt

> Build a Next.js application for a company website called "My Company". The content is managed in Cosmic CMS with the following object types: site-settings, subsidiaries, services, team-members, case-studies, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type. A parent holding company website for startup Life and Health Insurance company based and operating in Texas. Use the Moon Goddess. Incorporate Astrological theme and play with the muted colors from the image. This needs to remain professional, it is the parent holding company.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with a bucket containing the content types above

### Installation

```bash
bun install
bun run dev
```

Create environment variables (handled automatically in the Cosmic dashboard):

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all services
const { objects: services } = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single case study with related subsidiary
const { object: caseStudy } = await cosmic.objects
  .findOne({ type: 'case-studies', slug })
  .depth(1)
```

## Cosmic CMS Integration

This app reads from six object types: `site-settings`, `subsidiaries`, `services`, `team-members`, `case-studies`, and `testimonials`. Connected objects (like a case study's related subsidiary) are resolved automatically using the `depth` parameter. Read more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

- **Vercel** — Recommended for Next.js. Set the three Cosmic environment variables in your project settings.
- **Netlify** — Works with the Next.js runtime. Configure environment variables in the dashboard.

<!-- README_END -->