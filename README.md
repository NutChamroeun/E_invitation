# LurnLurn Cambodia — Khmer Wedding E-Invitation Monorepo

Multi-edition npm workspaces monorepo for luxury, mobile-first Khmer Traditional Wedding E-Invitations powered by **React 19**, **Vite 8**, **Tailwind CSS v4**, **GSAP ScrollTrigger**, **Framer Motion**, and **Lenis**.

## Workspace Structure

```text
.agents/skills/khmer-wedding-e-invitation/   # Reusable production blueprint skill
apps/
  e1-royal-plum/                             # Original Royal Plum edition
  e3-ivory-ribbon/                           # E3 Ivory Ribbon Couture edition (Gold + Royal Burgundy + Angkor Emerald + VS Wax Seal)
packages/
  guest-kit/                                 # Shared @lurnlurn/guest-kit workspace package
```

## Development

```bash
npm install
npm run dev:e3       # Run E3 Ivory Ribbon locally
npm run dev:e1       # Run E1 Royal Plum locally
npm run build        # Build all editions
```

## Deploying Each Edition on Vercel

Import this repository into Vercel and set the **Root Directory** to the edition you want to deploy:
- **E3 Ivory Ribbon**: `apps/e3-ivory-ribbon`
- **E1 Royal Plum**: `apps/e1-royal-plum`