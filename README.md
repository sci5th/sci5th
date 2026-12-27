# sci5th

sci5th — exploring the structure of human knowledge, with a focus on science and technology

This website is the home of sci5th and its projects.

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS with a custom dark token set (`ink.*`, `text.*`, `brand.*`, `accent.*`)
- **Fonts:** DM Sans, JetBrains Mono + Roboto, self-hosted in `src/app/fonts/` via `next/font/local` (OFL-1.1)
- **Icons:** `@heroicons/react` (outline, 24px)
- **Linting:** ESLint, Prettier
- **Runtime:** Node.js 18+

## Design System

See [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) for the token set, icon mapping, and
component conventions. The site is dark-only with modest pastel accents.

## Documentation

- [`AGENTS.md`](./AGENTS.md) — Coding conventions and standing rules for coding agents (current rules only, no change log).
- [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) — Design tokens, component states, and styling rules.
- [`docs/HISTORY.md`](./docs/HISTORY.md) — The full change log, newest entries first.
- [`docs/REVIEW_2026-05-13.md`](./docs/REVIEW_2026-05-13.md) — Architecture / tech-debt / design review and the plan for cloning this prototype into `fin5th`.

## Project Structure

```
.
├── README.md                           # This file
├── AGENTS.md                           # Coding-agent rules (loaded every session)
├── DESIGN_SYSTEM.md                    # Tokens, components, states
├── docs/
│   ├── HISTORY.md                      # Full change log
│   └── REVIEW_2026-05-13.md           # Triple-lens review + fin5th conversion plan
│
├── src/
│   ├── app/
│   │   ├── globals.css                 # Global styles
│   │   ├── layout.tsx                  # Root layout (metadata, viewport)
│   │   └── (main)/
│   │       ├── layout.tsx              # Shared shell: nav, logo, footer
│   │       ├── page.tsx                # sci5th landing (tagline + animated hero)
│   │       ├── about/
│   │       │   └── page.tsx            # About — how content is produced, scope
│   │       ├── asitime/
│   │       │   └── page.tsx            # asitime — AI news
│   │       ├── asiedulab/
│   │       │   └── page.tsx            # asiedulab — study and lesson guides
│   │       ├── cs/
│   │       │   └── page.tsx            # cs — computer science: algorithms
│   │       └── human-knowledge/
│   │           └── page.tsx            # Knowledge — interactive tree
│   ├── components/
│   │   ├── ScienceTreeHero.tsx         # Animated landing-page hero: science tree (React, rAF)
│   │   ├── EntryList.tsx               # Entries on asitime and asiedulab
│   │   ├── AsiChronologySlides.tsx     # Entry pictures
│   │   ├── AsiChronologyVideo.tsx      # Entry reels
│   │   ├── AlgorithmList.tsx           # Algorithms on the cs page (one demo runs at a time)
│   │   ├── UnityHero.tsx               # Click-to-play wrapper for Unity demos
│   │   ├── UnityPlayer.tsx             # Unity WebGL loader (client-only)
│   │   ├── CameraButtons.tsx           # On-screen camera buttons for a Unity demo
│   │   ├── unityCamera.ts              # Moves a Unity camera by pressing its keys
│   │   └── HumanKnowledgeMap.tsx       # Interactive knowledge tree component
│   ├── config/
│   │   ├── human-knowledge-tree.ts     # Knowledge tree data
│   │   ├── science-tree.ts             # Home page science tree: subjects, timing, layouts
│   │   ├── home-music.ts               # Home page music
│   │   ├── asi-time.ts                 # Date formatting for asitime
│   │   ├── asi-chronology.ts           # asitime news entries
│   │   ├── asi-edu-lab.ts              # asiedulab topics
│   │   └── cs-algorithms.ts            # cs algorithms and course credits
│   └── types/
│       └── css.d.ts
│
└── public/
    ├── sci5th_Logo_Black.svg
    ├── sci5th_Logo_Blue.svg
    ├── AsiChronology-*                 # asitime pictures and reels
    ├── AsiEduLab-*                     # asiedulab pictures and reels
    └── UnityGames/                     # Unity WebGL builds (course-based, see cs page)
```

## Pages

| Route                       | Description                                                       |
| --------------------------- | ----------------------------------------------------------------- |
| `/`                         | sci5th landing — tagline + animated hero                          |
| `/human-knowledge`          | Knowledge — interactive folder tree of fields                     |
| `/asitime`                  | asitime — AI news in plain words                                  |
| `/asiedulab`                | asiedulab — study guides and lesson ideas                         |
| `/cs`                       | cs — computer science: algorithms with Unity demos                |
| `/about`                    | About — how content is produced, scope, what this site isn't      |

## AI Disclosure

The asitime news and asiedulab guides are AI-drafted and not reviewed by experts; their pictures,
videos and music are original work made with AI assistance. The site says so in
a footer line on every page and on [`/about`](<./src/app/(main)/about/page.tsx>).

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
```

### Lint & Format

```bash
npm run lint
npm run format
```

## License

Private — all rights reserved.
