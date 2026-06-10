import SectionHeading from '@/components/SectionHeading'
import TeamCard from '@/components/TeamCard'
import { getTeamMembers } from '@/lib/cosmic'

export const metadata = {
  title: 'Team — Spirocor IPS',
}

export default async function TeamPage() {
  const team = await getTeamMembers()

  return (
    <div className="container-narrow py-24">
      <SectionHeading
        eyebrow="The Constellation"
        title="Our Team"
        description="Guided by the stars, grounded in service."
      />
      {team.length === 0 ? (
        <p className="text-center text-parchment/60">No team members available yet.</p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      )}
    </div>
  )
}