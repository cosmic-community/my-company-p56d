import { TeamMember } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TeamCard({ member }: { member: TeamMember }) {
  const m = member.metadata
  const name = getMetafieldValue(m?.name) || member.title
  const role = getMetafieldValue(m?.role)
  const bio = getMetafieldValue(m?.bio)
  const sign = getMetafieldValue(m?.astrological_sign)
  const photo = m?.photo

  return (
    <div className="card-hover overflow-hidden rounded-2xl border border-gold/20 bg-midnight-50 text-center">
      {photo?.imgix_url ? (
        <img
          src={`${photo.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
          alt={name}
          width={300}
          height={300}
          className="h-64 w-full object-cover"
        />
      ) : (
        <div className="flex h-64 items-center justify-center bg-midnight-100 text-5xl text-gold">
          ☽
        </div>
      )}
      <div className="p-6">
        <h3 className="font-serif text-xl text-parchment">{name}</h3>
        {role && <p className="mt-1 text-sm text-gold/80">{role}</p>}
        {sign && (
          <p className="mt-2 inline-block rounded-full border border-gold/30 px-3 py-1 text-xs uppercase tracking-widest text-gold/70">
            ✦ {sign}
          </p>
        )}
        {bio && <p className="mt-4 text-sm leading-relaxed text-parchment/60 line-clamp-4">{bio}</p>}
      </div>
    </div>
  )
}