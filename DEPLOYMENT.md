# Sri Sundar Mahal — Website Architecture & Deployment Guide

## Overview
Redesigned Next.js 15 + TypeScript + Tailwind CSS v4 website for **Sri Sundar Mahal** (99 Thippusultan Road, Sathyamangalam, Erode District, Tamil Nadu 638401).

### Key Modules
- **3D Architectural Accent**: `src/components/MandapamScene3D.tsx` (Three.js WebGL South Indian mandapam arch + 5-petal lotus emblem with static SVG fallback and reduced-motion/off-screen pausing).
- **Cinematic Animations**: GSAP + ScrollTrigger (`HeroSlider.tsx`, `ScrollVideoHero.tsx`) and Motion (`VenueShowcaseInteractive.tsx`, `GalleryGrid.tsx`).
- **Standardised Five Venues** (`src/lib/venues.ts`):
  1. `Sri Sundar Mahal` (`/halls/sri-sundar-mahal`) — 500–5,000 guests
  2. `Sri Kumaran Mahal` (`/halls/sri-kumaran-mahal`) — 300–1,500 guests
  3. `Sri Maharaja Mahal` (`/halls/sri-maharaja-mahal`) — 100–1,000 guests
  4. `Lotus Mini Hall` (`/halls/lotus-mini-hall`) — 25–200 guests
  5. `Golden Party Hall` (`/halls/golden-party-hall`) — 200–1,500 guests
- **Enquiry Backend**: `POST /api/enquiry` validates inputs server-side and forwards to `ENQUIRY_WEBHOOK_URL` if configured, or prepares a verified reference ID & structured WhatsApp handoff (`wa.me/919994177999`).

## Environment Variables
Create `.env.local` for production deployment:
```bash
# Optional: Webhook URL (CRM / Slack / Email relay / Form endpoint) for enquiry submissions.
# When omitted, the enquiry flow validates on the server and opens a structured WhatsApp handoff.
ENQUIRY_WEBHOOK_URL=
```

## Items Marked for Client Verification
Several items from the legacy website conflicted or lacked published confirmation and are documented in `src/lib/venues.ts` (`needsConfirmation`) and `src/lib/testimonials.ts`:
1. Exact seated dining room counts for Sri Kumaran Mahal, Sri Maharaja Mahal, Lotus Mini Hall, and Golden Party Hall.
2. Exact number of A/C guest rooms per hall and on-site vehicle parking counts.
3. Lotus Mini Hall stated capacity reconciliation (`125` vs `135` vs `200` across legacy pages) and hourly rate schedule.
4. Golden Party Hall dedicated walkthrough video (currently shown honestly as *Film coming soon*) and live booking confirmation.
5. Client-approved written customer testimonials to replace the tagged `Sample` layout cards (live Google Reviews link is active via Place ID `ChIJPWVdqwAhqTsR6d2Wl44ZdHA`).

## Commands
```bash
npm install
npm run typecheck
npm run build
npm run start
```

