# Intimate Cards

A thoughtful conversation game for two players. Draw cards, answer prompts, and connect deeper.

## Design Philosophy

> "Opinionated minimalism with one delightful detail"

This project explores how a minimal interface can create intimacy between two remote players. I optimized for:

- **Mobile-first interaction** — feels native on phones during video calls
- **Date-synced shuffle** — both players see same card order without a backend
- **Premium card flip** — the ONE interaction that received extra polish (spring physics, dynamic shadows)
- **Restraint** — facilitates conversation, doesn't try to replace it

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS v3
- **State:** React useState + LocalStorage
- **Animations:** Pure CSS (no external libraries)
- **Deployment:** Vercel

## Key Features

- 🎴 24 conversation-starting cards
- ✨ Premium 3D card flip animation with spring physics
- 💾 Auto-save progress (survives browser refresh)
- 📱 Mobile-optimized touch targets
- 🔄 Date-based sync for remote play

## How Remote Sync Works

No backend required. Both players get the same shuffled deck if they start on the same day:

```javascript
const seed = new Date().toDateString(); // "Mon Jan 20 2026"
shuffleWithSeed(DECK, seed); // Same seed → same order
```

Players coordinate turns verbally (video call, phone, etc).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy

```bash
npx vercel --prod
```

## What I'd Improve With More Time

- WebRTC for real-time sync
- Custom card deck creator
- Accessibility refinements (screen reader support)
- Keyboard shortcuts (Space to draw, Enter for next)

---

