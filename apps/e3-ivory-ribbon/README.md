# E3 Ivory Ribbon — Luxury Khmer Traditional Wedding E-Invitation

Mobile-first Cambodian digital wedding invitation built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **GSAP 3 ScrollTrigger**, **Framer Motion**, and **Lenis**, following the `.agents/skills/khmer-wedding-e-invitation/SKILL.md` production blueprint.

Powered by **[LurnLurn Cambodia](https://lurnlurn.com)**.

---

## Architecture & Dynamic Routes

- **`/`** — Unobstructed woven-linen & ivory embroidered gatefold cover (`720:874` aspect-locked on desktop, full-bleed on mobile) → trimmed ribbon-untie video (`public/video/intro-gatefold.mp4`) → 3D swinging double doors (`rotateY ±108°`) revealing the Hero homepage at `y = 0`.
- **`/invite/:guestSlug`** & **`/to/:guestSlug`** (plus `/?to=Name`) — Personalized guest cover displaying a borderless calligraphic guest crest above the ribbon, paired with dynamic Open Graph meta injection via `api/invite.js` + `vercel.json` for personalized Telegram, Messenger, and Facebook link previews.
- **`/dashboard`** (alias **`/admin`**) — Lazy-loaded Private Host Guest Link Manager (`React.lazy`, completely hidden from the guest view) with single & bulk guest adding, Khmer honorific quick-chips, `VIP / Family / Friends / Work` tags, Sent tracking, search/filter, Copy Link, Copy Khmer Paragraph + Link, Telegram & Native Share, Live Cover Preview, `localStorage` persistence, and UTF-8 BOM CSV export.
- **`packages/guest-kit/` (`@lurnlurn/guest-kit`)** — Shared workspace package for Khmer-safe slug encoding/decoding, URL builders, route parsing, and formal Khmer invitation paragraphs.

---

## Development & Production Build

```powershell
npm.cmd install
npm.cmd run dev        # Start Vite dev server
npm.cmd run test:kit   # Verify @lurnlurn/guest-kit, Khmer graphemes & OG HTML injection
npm.cmd run build      # Build production bundle into dist/
```

---

## Fast Client Swap Checklist (New Wedding)

1. **`src/config/invitation.js`**: Update groom/bride names, parents, wedding ISO date (`+07:00`), Khmer lunar date, venue + Google Maps URL, ceremonies, gallery items, `music.tracks` (`volume: 0.3`), KHQR accounts, and closing lines.
2. **`index.html` & `api/invite.js`**: Update default couple names, wedding date/venue text, production domain origin, and `og:image` URL.
3. **`public/images/` & `public/audio/`**: Replace responsive couple WebP portraits (`480w` & `800w`) and trimmed MP3 songs (keep root-relative `/images/...`, `/audio/...`, `/video/...` paths).