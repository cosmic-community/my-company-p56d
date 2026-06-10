export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: string
  description?: string
}) {
  return (
    <div className="text-center mb-14">
      {eyebrow && (
        <p className="mb-3 text-xs uppercase tracking-[0.4em] text-gold/80">{eyebrow}</p>
      )}
      <h2 className="font-serif text-4xl md:text-5xl text-parchment">{title}</h2>
      <div className="section-divider" />
      {description && (
        <p className="mx-auto max-w-2xl text-base font-light text-parchment/65">
          {description}
        </p>
      )}
    </div>
  )
}