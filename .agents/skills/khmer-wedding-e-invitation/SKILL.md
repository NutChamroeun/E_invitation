---
name: khmer-wedding-e-invitation
description: Complete production blueprint for building luxury, mobile-first Khmer Traditional Wedding E-Invitation websites with React 19, Vite 8, Tailwind CSS v4, GSAP ScrollTrigger, Framer Motion, Lenis, 3D gatefold video-to-door intros, Khmer typography, multi-track pre-buffered audio, dynamic /invite/:guestSlug routes, Vercel serverless OG guest previews, and a /dashboard Guest Link Manager.
---

# Khmer Wedding E-Invitation — Complete Production Skill

Use this blueprint to build, customize, and deploy luxury Cambodian digital wedding invitations rapidly with zero mobile, Khmer Unicode, audio, or 3D layout bugs.

---

## 1. Tech Stack & Monorepo Structure

- **Core**: React 19 + Vite 8 (`base: '/'`) + Tailwind CSS v4
- **Motion**: GSAP 3 (`ScrollTrigger` with `ignoreMobileResize: true`) + Framer Motion + Lenis (`syncTouch: false`)
- **Self-Hosted Fonts** (zero FOUT/CLS, works in Telegram/Facebook in-app browsers):
  - `@fontsource/moul` — Khmer display headings (`line-height: 1.95`)
  - `@fontsource/battambang` — Khmer body & mixed Khmer/Latin names (`line-height: 1.9`)
  - `@fontsource/cormorant-garamond` — English editorial serif

```text
api/
  invite.js                       # Vercel Function: dynamic OG title & Khmer paragraph per guest
packages/
  guest-kit/                      # Shared npm workspace (@lurnlurn/guest-kit)
    package.json
    index.js                      # encodeGuestSlug, decodeGuestSlug, buildGuestInviteUrl, buildKhmerGreeting, parseInviteRoute
public/
  audio/
    wedding-music.mp3             # Track 1 (leading silence trimmed)
    preah-thong.mp3               # Track 2 (leading silence trimmed)
  images/
    bg-lace-linen.webp            # Main fixed woven-linen backdrop
    cover-linen-tile.webp         # Seamless desktop gallery backdrop tile
    intro-gatefold-poster.webp    # Static frame-0 closed cover (720x874 HD)
    intro-doors-unribboned.webp   # Clean mirrored unribboned doors (720x874 HD)
    kbach-gold-corner.webp        # Carved 3D gold Khmer corner ornament
    lurnlurn-logo.webp            # Studio credit emblem (160x160)
    couple-*-480.webp / -800.webp # Responsive WebP portraits (optional face-only privacy blur)
  video/
    intro-gatefold.mp4            # Trimmed ribbon-untie clip (~2.3s, crf 17, faststart)
src/
  config/invitation.js            # SINGLE SOURCE OF TRUTH for client wedding details
  pages/DashboardPage.jsx         # Lazy-loaded /dashboard Guest Link Manager (hidden from guests)
  components/
    opening/OpeningEnvelope.jsx   # Clear cover + borderless guest calligraphy -> video untie -> 3D door swing
    sections/                     # Hero, InvitationScroll, WeddingInfo, CeremonyTimeline, Gallery, Footer
    ui/                           # MusicButton (360° medallion), KhqrModal, Lightbox, InteractiveCard, MagneticButton
    ornaments/                    # KbachCorner, KbachDivider, KhmerUnionSymbol, LotusFlower, CeremonyIcon
    effects/                      # LinenBackdrop, FloatingOrnaments, FloatingPetals, GoldenParticles
  hooks/                          # useAudioPlayer, useBidirectionalScroll, useCountdown, useGuestName
  lib/                            # khmer.js (Khmer digits/dates), calendar.js (Google + .ics), images.js
vercel.json                       # Rewrites /invite/:slug & /to/:slug -> /api/invite, SPA fallback -> /index.html
```

---

## 2. Dynamic Routes & Host Dashboard

- **`/`** → Clean, unobstructed wedding cover.
- **`/invite/:guestSlug`** (and `/to/:guestSlug` / `/?to=Name`) → Personalized invitation:
  - Server-side (`api/invite.js`) injects the guest's name and a respectful Khmer wedding invitation paragraph into `<title>`, `og:title`, and `og:description` so **Telegram, Messenger, and Facebook** show a personalized preview card.
  - Front cover renders a **borderless calligraphic guest crest** (feathered radial ivory glow, delicate gold filigree crown, harmonized `"Battambang", "Cormorant Garamond"` typography so mixed Khmer + English names like `លោក Heng និងភរិយា` look balanced).
- **`/dashboard`** (alias `/admin`) → Private Host / Studio Guest Link Manager (code-split via `React.lazy`, never shown in guest UI):
  - Single & Bulk guest add, Khmer honorific chips (`លោក`, `លោកស្រី`, `អ្នកនាង`, `កញ្ញា`, `បង`, `ឯកឧត្តម`, `និងភរិយា`, `និងស្វាមី`, `និងគ្រួសារ`), groups (`VIP / Family / Friends / Work`), Sent status tracking, search/filter, Copy Link, Copy Khmer Paragraph + Link, Telegram/Native Share, Live Preview, `localStorage` persistence, and CSV export.

---

## 3. Fast Client Swap Checklist (New Wedding)

1. **`src/config/invitation.js`**: Swap groom/bride names, parents, wedding ISO date (`+07:00`), lunar date, venue + Google Maps link, ceremonies, gallery photo base names, `music.tracks` (`volume: 0.3`), closing lines, and `giftQr`.
2. **`index.html` & `api/invite.js`**: Update couple names, wedding date/venue text, domain origin, and full `https://...` `og:image` URL.
3. **`public/images/` & `public/audio/`**: Replace couple WebPs (`480px` & `800px`) and MP3s (always use root-relative `/images/...`, `/audio/...`, `/video/...` so nested `/invite/:slug` routes never 404).

---

## 4. Media Preparation Commands

### Trim Ribbon-Untie Video (Zero cursor, zero UI, zero trailing sample scene)
```bash
ffmpeg -y -i raw-intro.mp4 -vf "fps=2,scale=240:-1,tile=4x4" contact-sheet.png
ffmpeg -y -ss 2.55 -to 5.44 -i raw-intro.mp4 -an \
  -vf "setpts=0.80*PTS,unsharp=3:3:0.45:3:3:0.0" \
  -c:v libx264 -profile:v high -level 4.1 -pix_fmt yuv420p -crf 17 -preset slow \
  -movflags +faststart public/video/intro-gatefold.mp4
ffmpeg -y -i public/video/intro-gatefold.mp4 -frames:v 1 -q:v 95 public/images/intro-gatefold-poster.webp
ffmpeg -y -sseof -0.04 -i public/video/intro-gatefold.mp4 -frames:v 1 -q:v 95 public/images/intro-doors-unribboned.webp
```

### Trim Silent Intros from MP3 Songs (Instant Play & Track Switching)
```bash
ffmpeg -i song.mp3 -t 10 -af silencedetect=n=-35dB:d=0.2 -f null -
ffmpeg -y -ss 2.1 -i song.mp3 -c:a copy public/audio/song-clean.mp3
```

---

## 5. Battle-Tested Engineering Rules

1. **Zero-Flash Video → 3D Door Handoff**: Pre-decode `intro-doors-unribboned.webp` on mount at `z-20` behind `z-22` video; trigger 3D doors `0.24s` before video end with `0.24s` `autoAlpha: 0` fade and `power2.inOut` (avoid `expo.inOut` initial stall); include a `2.8s` safety timer for mobile in-app browsers.
2. **Aspect-Locked Desktop Cover**: Full-bleed on mobile (`h-dvh w-full`), native `720:874` portrait card (`sm:h-[min(92dvh,840px)]`) over warm raw-linen backdrop on tablet/desktop so artwork never upscales or blurs.
3. **Portal All Modals & Isolate Fixed Controls**: Keep `MusicButton` outside transformed/blurred `<div ref={contentRef}>` and wrap `KhqrModal` & `Lightbox` in `createPortal(..., document.body)` at `z-[80]`.
4. **Always Land at Top Hero (`y = 0`)**: Set `history.scrollRestoration = 'manual'`, lock overflow on both `html` and `body` while closed, and reset `window.scrollTo(0, 0)` + `lenis.scrollTo(0, { immediate: true })` when doors open.
5. **Khmer Grapheme Integrity**: Always split Khmer strings with `new Intl.Segmenter('km', { granularity: 'grapheme' })` so subscripts (`្`) and vowels never break.
6. **Silky Mobile Scroll**: Use `overflow-x: clip` on `html, body, main`, `ScrollTrigger.config({ ignoreMobileResize: true })`, Lenis `syncTouch: false`, compact `±18px` slide reveals, and `w-[min(78vw,315px)]` 3D gallery cards.
7. **0ms Multi-Track Audio**: Pre-create & `.load()` a separate `Audio` instance (`preload = 'auto'`) per track; call `onOpenStart()` on the first click tick.
8. **Post-Deploy Social Cache Refresh**: Refresh Facebook/Messenger via `developers.facebook.com/tools/debug/` (**Scrape Again**) and Telegram via `@WebpageBot`.