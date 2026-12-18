import { invitation } from '../../config/invitation'
import KbachCorner from '../ornaments/KbachCorner'
import KbachDivider from '../ornaments/KbachDivider'
import KhmerUnionSymbol from '../ornaments/KhmerUnionSymbol'
import LotusFlower from '../ornaments/LotusFlower'
import InteractiveCard from '../ui/InteractiveCard'

export default function InvitationScrollSection() {
  return (
    <section id="invitation-card" className="relative px-4 py-16 sm:px-6 sm:py-24">
      {/* 3D Card Flip Entrance */}
      <div className="mx-auto max-w-3xl" data-reveal="flip-3d" data-duration="1">
        <InteractiveCard className="linen-card relative overflow-hidden rounded-2xl px-6 py-11 text-center sm:px-12 sm:py-14">
          <KbachCorner position="top-left" className="pointer-events-none absolute top-3 left-3 h-12 w-12 sm:h-15 sm:w-15" />
          <KbachCorner position="top-right" className="pointer-events-none absolute top-3 right-3 h-12 w-12 sm:h-15 sm:w-15" />
          <KbachCorner position="bottom-left" className="pointer-events-none absolute bottom-3 left-3 h-12 w-12 sm:h-15 sm:w-15" />
          <KbachCorner position="bottom-right" className="pointer-events-none absolute right-3 bottom-3 h-12 w-12 sm:h-15 sm:w-15" />

          <div className="relative z-10">
            <div data-reveal="scale-in">
              <LotusFlower bloom={false} className="mx-auto h-11 w-13 sm:h-12 sm:w-14" />
            </div>
            <h2 data-reveal="mask-up" data-delay="0.06" className="font-moul mt-1.5 text-2xl text-plum sm:text-3xl">
              {invitation.message.heading}
            </h2>
            <p data-reveal="blur-up" data-delay="0.1" className="font-serif-en mt-1 text-base italic text-ink-muted sm:text-lg">
              {invitation.message.english}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 border-y border-gold/30 py-6 sm:grid-cols-2 sm:gap-8">
              <div data-reveal="slide-left" data-delay="0.08">
                <p className="font-serif-en text-xs tracking-[0.24em] text-gold-dark uppercase">Groom’s Parents</p>
                <p className="font-khmer mt-2 text-base font-bold text-plum sm:text-lg">{invitation.parents.groom.father}</p>
                <p className="font-khmer text-base font-bold text-plum sm:text-lg">{invitation.parents.groom.mother}</p>
              </div>
              <div data-reveal="slide-right" data-delay="0.12" className="border-t border-gold/25 pt-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8">
                <p className="font-serif-en text-xs tracking-[0.24em] text-gold-dark uppercase">Bride’s Parents</p>
                <p className="font-khmer mt-2 text-base font-bold text-plum sm:text-lg">{invitation.parents.bride.father}</p>
                <p className="font-khmer text-base font-bold text-plum sm:text-lg">{invitation.parents.bride.mother}</p>
              </div>
            </div>

            <p data-reveal="blur-up" data-delay="0.1" className="font-khmer mx-auto mt-7 max-w-xl text-sm leading-[2.15] text-ink sm:text-base">
              {invitation.message.body}
            </p>

            <div data-reveal="scale-in" data-delay="0.12" className="mt-8 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-6">
              <div>
                <span className="font-khmer block text-xs text-ink-muted">កូនប្រុសនាម</span>
                <p className="font-moul text-xl text-plum sm:text-2xl">{invitation.couple.groom.khmer}</p>
                <p className="font-serif-en text-sm tracking-wider text-gold-dark uppercase">{invitation.couple.groom.english}</p>
              </div>
              <KhmerUnionSymbol compact className="my-1 sm:mt-4" />
              <div>
                <span className="font-khmer block text-xs text-ink-muted">កូនស្រីនាម</span>
                <p className="font-moul text-xl text-plum sm:text-2xl">{invitation.couple.bride.khmer}</p>
                <p className="font-serif-en text-sm tracking-wider text-gold-dark uppercase">{invitation.couple.bride.english}</p>
              </div>
            </div>

            <div data-reveal="line-expand" data-delay="0.14">
              <KbachDivider className="mx-auto mt-8 h-6 w-48 text-gold sm:w-56" />
            </div>
          </div>
        </InteractiveCard>
      </div>
    </section>
  )
}