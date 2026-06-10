import SectionHeading from '@/components/SectionHeading'
import SubsidiaryCard from '@/components/SubsidiaryCard'
import { getSubsidiaries } from '@/lib/cosmic'

export const metadata = {
  title: 'Subsidiaries — Spirocor IPS',
}

export default async function SubsidiariesPage() {
  const subsidiaries = await getSubsidiaries()

  return (
    <div className="container-narrow py-24">
      <SectionHeading
        eyebrow="Under Our Umbrella"
        title="Our Subsidiaries"
        description="Independent insurance brands resolving to their own domains, supported by our shared services."
      />
      {subsidiaries.length === 0 ? (
        <p className="text-center text-parchment/60">No subsidiaries available yet.</p>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {subsidiaries.map((sub) => (
            <SubsidiaryCard key={sub.id} subsidiary={sub} />
          ))}
        </div>
      )}
    </div>
  )
}