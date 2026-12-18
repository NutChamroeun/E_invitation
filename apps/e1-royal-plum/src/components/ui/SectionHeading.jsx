import KbachDivider from '../ornaments/KbachDivider'

export default function SectionHeading({ eyebrow, khmer, english, className = '' }) {
  return (
    <header className={`mx-auto max-w-xl text-center ${className}`}>
      {eyebrow ? (
        <p data-reveal="fade-up" className="font-serif-en text-xs tracking-[0.3em] text-gold-dark uppercase sm:text-sm">
          {eyebrow}
        </p>
      ) : null}
      <div className="overflow-hidden py-1">
        <h2 data-reveal="mask-up" data-delay="0.06" className="font-moul mt-1 text-2xl text-plum sm:text-3xl">
          {khmer}
        </h2>
      </div>
      {english ? (
        <p data-reveal="fade-up" data-delay="0.12" className="font-serif-en mt-0.5 text-lg italic text-ink-muted sm:text-xl">
          {english}
        </p>
      ) : null}
      <div data-reveal="line-expand" data-delay="0.16">
        <KbachDivider className="mx-auto mt-3 h-6 w-48 text-gold sm:w-56" />
      </div>
    </header>
  )
}
