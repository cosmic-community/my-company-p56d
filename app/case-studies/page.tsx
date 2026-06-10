import SectionHeading from '@/components/SectionHeading'
import CaseStudyCard from '@/components/CaseStudyCard'
import { getCaseStudies } from '@/lib/cosmic'

export const metadata = {
  title: 'Case Studies — Spirocor IPS',
}

export default async function CaseStudiesPage() {
  const studies = await getCaseStudies()

  return (
    <div className="container-narrow py-24">
      <SectionHeading
        eyebrow="Proven Impact"
        title="Case Studies"
        description="How our shared services empower subsidiaries to thrive."
      />
      {studies.length === 0 ? (
        <p className="text-center text-parchment/60">No case studies available yet.</p>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {studies.map((study) => (
            <CaseStudyCard key={study.id} study={study} />
          ))}
        </div>
      )}
    </div>
  )
}