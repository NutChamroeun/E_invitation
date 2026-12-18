import { invitation } from '../../config/invitation'
import { formatTimeKh } from '../../lib/khmer'
import CeremonyIcon from '../ornaments/CeremonyIcon'
import InteractiveCard from '../ui/InteractiveCard'
import SectionHeading from '../ui/SectionHeading'

export default function CeremonyTimelineSection() {
  return (
    <section id="timeline" className="relative px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Traditional Ceremonies" khmer="កម្មវិធីពិធីមង្គលការ" english="Wedding Ceremony Timeline" />

        <div className="relative mt-8 sm:mt-10">
          <div className="absolute top-2 bottom-2 left-5 w-[1.5px] bg-gold/25 md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />
          <div data-scrub="timeline-spine" className="absolute top-2 bottom-2 left-5 w-[1.5px] origin-top bg-gradient-to-b from-gold via-gold-dark to-plum md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />

          <ol className="space-y-3.5 sm:space-y-4.5">
            {invitation.ceremonies.map((item, idx) => {
              const isLeft = idx % 2 === 0
              return (
                <li key={`${item.time}-${item.khmer}`} className={`relative flex items-start md:items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div data-reveal="scale-in" className="absolute left-5 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-gold/80 bg-cream text-plum shadow-[0_4px_12px_rgba(62,39,77,0.14)] md:left-1/2 sm:h-10 sm:w-10">
                    <CeremonyIcon name={item.icon} className="h-5 w-5 sm:h-5.5 sm:w-5.5" />
                  </div>
                  <div data-reveal={isLeft ? 'slide-left' : 'slide-right'} data-delay="0.04" className={`ml-12 w-full md:ml-0 md:w-[calc(50%-2.25rem)] ${isLeft ? 'md:pr-2 md:text-right' : 'md:pl-2 md:text-left'}`}>
                    <InteractiveCard className="linen-card rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5">
                      <div className={`flex flex-wrap items-center justify-between gap-2 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                        <h3 className="font-moul text-base text-plum sm:text-lg">{item.khmer}</h3>
                        <span className="font-khmer shrink-0 rounded-full border border-gold/45 bg-cream px-2.5 py-0.5 text-[11px] font-bold text-plum">
                          {formatTimeKh(item.time)}
                        </span>
                      </div>
                      <p className="font-serif-en -mt-0.5 text-xs italic text-gold-dark sm:text-sm">{item.english}</p>
                      <p className="font-khmer mt-1 text-xs leading-[1.7] text-ink-muted sm:text-[13px]">{item.description}</p>
                    </InteractiveCard>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}