# AGENTS.md — Coding Agent Instructions

## Project Overview

This is the sci5th website: a Next.js 15 (App Router) project in TypeScript with Tailwind CSS. sci5th — exploring the structure of human knowledge, with a focus on science and technology

The site is a deep working prototype intended to scale into a larger application. Keep architecture production-shaped: dynamic routes, config-driven data, shared components.

## Conventions

- **Language:** TypeScript (strict mode). No `any` types unless unavoidable.
- **Styling:** Tailwind CSS utility classes only. No CSS modules or inline `style` objects unless necessary for dynamic positioning.
- **Design tokens:** All colors go through the `ink.*`, `text.*`, `brand.*`, `accent.*`, `feedback.*` tokens defined in `tailwind.config.ts` and mirrored as `:root` CSS variables in `globals.css`. Do not introduce hex literals or raw `slate-*` / `gray-*` classes. See `DESIGN_SYSTEM.md`.
- **Theme:** Dark-only. No light mode, no theme toggle.
- **Fonts:** DM Sans (`font-sans`) for body/shell; JetBrains Mono (`font-mono`) only for the knowledge tree. Self-hosted from `src/app/fonts/` (Fontsource WOFF2, OFL-1.1, licence texts alongside) and loaded via `next/font/local` in `src/app/layout.tsx`. Do not switch back to `next/font/google`: on Next 15 it randomly crashes the build (vercel/next.js#99114).
- **Icons:** `@heroicons/react/24/outline`. When adding a new field to the knowledge tree, extend `FIELD_ICONS` in `src/config/human-knowledge-tree.ts` if an appropriate glyph exists.
- **Components:** React functional components with hooks. No class components.
- **Imports:** Use `@/` path alias for `src/` imports (e.g., `@/components/HumanKnowledgeMap`).
- **Formatting:** Prettier with `prettier-plugin-tailwindcss`. Run `npm run format` before committing.
- **Linting:** ESLint with `eslint-config-next`. Run `npm run lint` to check.

## File Organization

- **Pages** go in `src/app/(main)/` using Next.js App Router conventions.
- **Shared components** go in `src/components/`.
- **Configuration / data** goes in `src/config/` (e.g. `human-knowledge-tree.ts`, `cs-algorithms.ts`).
- **Static assets** (logos, images) go in `public/`.
- **Long-form documentation** (the triple-lens review, archived history) goes in `docs/`. Only `README.md`, `AGENTS.md`, and `DESIGN_SYSTEM.md` live at the repo root.

## Key Patterns

- The `(main)` route group provides a shared shell (logo, nav, footer). The logo strip's right-hand accent is `sci5th_Logo_Blue.svg` across all surfaces (`/`, `/human-knowledge`, `/algorithms`).
- The `HumanKnowledgeMap` component uses a scoped `km-*` CSS block (intentional Tailwind exception). The block lives at the bottom of `src/app/globals.css` and consumes the shared `:root` tokens — do not reintroduce local hex values. Category colors are applied via `cat-formal`, `cat-natural`, `cat-applied`, `cat-social`, `cat-humanities`, `cat-professions` classes at the top level, inherited by descendants.
- **Every topic in the knowledge tree has a one-sentence explanation** (`d` in `human-knowledge-tree.ts`): a full sentence at high school level, at most 130 characters, no company names. A profession starts with "This is a profession:". The page shows it under the clicked row; `demo` adds a link to a demo on this site. New topics need one too (a test checks it).
- The tree supports full ARIA `tree` / `treeitem` semantics with keyboard navigation (↑/↓ move, →/← expand/collapse, Enter/Space toggle, Home/End jump). Preserve these when editing.
- sci5th is the site/brand; future sci5th projects live at sibling top-level routes (e.g., `/[future-project]`).

## Asset References

- **All references to files in `/public/` must go through `assetUrl()`** (`src/config/asset-manifest.ts`) so they pick up a content-hash query suffix. `assetUrl("/Foo.webp")` returns `/Foo.webp?v=<sha256-prefix>` when the file is in the manifest, or the raw path as a fallback. This keeps users from being stuck on a cached v1 after we ship a same-named v2.
- The manifest is **auto-generated** by `scripts/build-asset-manifest.mjs` from every `/public/*.webp` and `*.mp4`, every Unity build file under `/public/UnityGames/`, and the logo SVGs/favicons. It runs automatically via `npm run prebuild`, manually via `npm run asset-manifest`, and is checked in so the type-checker sees the latest hashes.
- When adding a new file type that needs cache-busting, extend the `GLOBS` array in the script. Top-level `/public/*.mp4` is already included. Routing a single file through `assetUrl()` while leaving it absent from the manifest is harmless — it just won't bust.

## Image Pipeline

- `scripts/optimize-image.mjs` turns a `.png` or `.jpg` dropped into `/public/` into a 1280×720 WebP (60–120 KB); the pre-commit hook runs it.

## Pre-commit Hooks

- Hooks run via **lefthook** (`lefthook.yml`). One-time setup: `npm install` then `npx lefthook install`. Skip a single commit with `git commit --no-verify`. Hooks: auto-optimize new images, regenerate the asset manifest when `/public/` changes, format staged TS/TSX/CSS via Prettier.

## CI

- `.github/workflows/ci.yml` runs on every push to `main` and every PR: `npm ci` → `npm run asset-manifest` → `tsc --noEmit` → `npm run lint` → `npm test` → `npm run build` → `npm run check-bundle-size`. Build failures (including any drift from `output: "export"`) and bundle-budget violations surface in CI before merge.

## Bundle Budget

- Soft cap: **150 KB First Load JS per route.** Enforced in CI by `scripts/check-bundle-size.mjs` after every build. Exempt routes (with a one-line justification) live in the `EXEMPTIONS` object in the script. Current exemption: `/human-knowledge` at 185 KB (tree `DATA` constant inlined; grows as nodes are added). The cap is soft: when shipping intentionally heavier content, bump `capKb` (or `CAP_KB`) explicitly with an updated reason rather than letting it slide silently.

## Tests

- Vitest. Pure modules (no React, no DOM) get a `.test.ts` alongside the source — see `src/components/HumanKnowledgeMap.search.test.ts` for the pattern. Run `npm test` (one-shot) or `npm run test:watch`. Tests run in CI between `lint` and `build`.

## Deployment

- **Target: static export.** `next.config.ts` sets `output: "export"`. The build produces a fully static site under `out/` that can be served from any static host (Cloudflare Pages, Netlify, GitHub Pages, S3+CloudFront). Do not introduce server-only features (Route Handlers, Server Actions, middleware that requires a Node runtime, `next/image` with the default loader, ISR, `revalidate`, dynamic `cookies()`/`headers()` reads) — they will break the export. `images.unoptimized = true` is set for the same reason; keep using `unoptimized` on `<Image>`.

## Do

- Keep pages simple — data imported from `@/config/*` at the top, single default export component.
- Use `unoptimized` on `<Image>` for local assets (no Next.js image optimization pipeline).
- Maintain responsive design: mobile-first with Tailwind breakpoints (`md:`, `lg:`).
- Use semantic HTML where appropriate (`<nav>`, `<main>`, `<footer>`).
- Update `README.md` and this `AGENTS.md` when making significant structural changes (per project instructions).
- Log notable changes at the top of `docs/HISTORY.md`, in one or two sentences each. Never add history to this file: it is loaded in every AI session, so it holds only current rules.

## Do Not

- Do not install additional CSS frameworks or UI libraries beyond what's already listed.
- Do not add server-side API routes — this is a static site.
- Do not add comments or docstrings to code unless they explain non-obvious logic.
- Do not refactor or rename existing files without being asked.

## Standing Rules

- **Use stable tools and libraries only.** Prefer stable, mature, widely-adopted dependencies. Avoid experimental, alpha, or beta packages unless explicitly approved. If only an experimental option exists for a requirement, flag it before adding.
- **Respect copyright and licensing.** When handling images, videos, text, fonts, code snippets, or any third-party asset, verify it is properly licensed or in the public domain. If you spot a potential copyright or legal violation anywhere in the project, surface it with a concrete recommendation to either resolve it (add attribution, replace with a properly licensed alternative) or remove it.
- **Respect `prefers-reduced-motion` in every animation.** Any new animated component must read the user's `(prefers-reduced-motion: reduce)` preference and either skip the animation entirely or replace it with a quiet static equivalent. For JS-driven animation (rAF, requestIdleCallback, setInterval): gate the loop behind a `useEffect` hook that calls `window.matchMedia("(prefers-reduced-motion: reduce)")` (mirror the pattern in `ScienceTreeHero.tsx` — sync once, subscribe to `change`, snap to the final frame when reduced motion is on). For CSS-driven animation: add a `@media (prefers-reduced-motion: reduce) { … }` block that either sets `animation: none` or swaps the animation for a static box-shadow / outline (mirror the `.km-node[data-highlight="true"]` pattern at the bottom of `globals.css`). Don't ship an animation that has no reduced-motion path.
- **Check the security of everything that enters the project, and also everything that leaves the project.** Vet inbound dependencies, assets, code snippets, data, and user input for known vulnerabilities, malicious content, secrets, or supply-chain risk before they land. Review outbound content, commits, build artifacts, deployments, network calls, and exported data for leaked credentials, PII, internal details, or unsafe destinations before anything ships. Surface concerns with a concrete mitigation.
- **Disclose AI-generated content.** The texts on the site are AI-drafted and not independently fact-checked; the home page animation and music are original work made with AI assistance. Two disclosure surfaces: the global footer (`src/app/(main)/layout.tsx`, one line plus a link to `/about`) and `/about` ("How content is produced", "Animation, music, and demos", "What this site is not"). Third-party or tutorial-derived work is credited next to where it appears: the two Unity demos on `/algorithms` were built by following Penny de Byl's courses, so each one shows its course credit (`credit` in `src/config/cs-algorithms.ts`; never remove it).
- **Home page music (owner, 2026-12-27).** The hero first plays silently; the "Play with music" button restarts it together with `public/home-music.mp3`, an original piece composed for this animation. Sound never starts by itself. The audio is the clock and runs second for second with `science-tree.ts`: if the tree's timing changes, the music must be made again (`HOME_MUSIC_MARKS` in `src/config/home-music.ts` guards this).
- **Music for sci5th content (owner, 2026-12-27).** Free choice of instruments, bass guitar included; it only has to sound good. Use only our own compositions or public-domain scores, with CC0 samples or our own synthesis.
- **The owner's favorites (owner, 2026-12-30).** Good first choices for new reels and pictures. The owner still chooses for each topic, and reels made as a set each get a different palette. The color picture, the color codes, and the music files are in `RR_Database/favorites/`.
  - Palette "Ghost Light" (from the `NeutrinoPhysics` reel, 27 December 2026): dark blue-gray background `#101522` to `#3a425a`, gold `#edae48`, cyan `#32c8e1`, magenta `#e8359f`, white text.
  - Music "Ghosts" (same reel): soft piano theme, quick harp notes, small electronic answers, glass sounds, cello, bass guitar and a light beat, E minor and G major, about 94 beats per minute. For a new reel, write a new version instead of copying it.
  - Music "Science tree music" (the home page music of this site, original version of 27 December 2026): 36 seconds, `science-tree-music.wav` and `.mp3`. For a new reel, write a new version instead of copying it.
  - Music "The Way Back" (from the reel "Nature made us", 1 January 2027): piano, harp, flute, clarinet, strings, marimba, bells, bass guitar and a light beat, 90 seconds; the opening melody comes back at the end, played backward. Files: `the-way-back.wav` and `.mp3`. For a new reel, write a new version instead of copying it.
  - Colors only, not the music: "Night Sky" (from the `TheoreticalPhysics` reel, 30 December 2026): blue `#1b2fb4`, sky blue `#5fa8ff`, violet `#b070ff`, deep violet `#2a1488`, light cyan `#8ff0ff`, pink `#ff8fe0`, gold `#ffd04a`.
  - Colors only, not the music: "Neon" (from the asitime reel of 20 December 2026): near-black `#05060b` with deep indigo `#1c1450`, cyan `#3ff0ff`, magenta `#ff3fd2`, lime `#c6ff4a`, orange `#ff8a3d`, pink `#ff4f9a`, white `#f4f6ff`.
  - Palette "Evening Garden" (the colors of this website, from `tailwind.config.ts`, and of the home page tree, from `src/config/science-tree.ts`). Backgrounds: dark ink `#0f1218` and `#161a22`, blue-gray `#2a3140`, soft glow `#43495e`. Main colors: leaf `#c9dca5`, sky `#a7c5e8`, sand `#e3cf9b`, rose `#e7b9c7`, lilac `#c4b0e3`, sage `#a3d4bd`, peach `#ffd4b8`, aqua `#b8e4f5`, periwinkle `#c2ccff`, pale violet `#d9c8ff`, silver `#cfd8e6`; lighter versions from the tree: sky `#b8d4ff`, lilac `#c9b8ff`, sage `#b8e6d2`, rose `#f5c2d4`. Thin lines and dots: coral `#f79797`, yellow `#f7e497`, lime `#e4f797`, green `#97f797`, turquoise `#97f7e4`, violet `#9797f7`, orchid `#f797e4`. Text: warm white `#e9e8e2`.
- **Page names (owner's standing rule, 2026-12-25; changed 2026-12-31).** Visible names are short: menu `home`, `knowledge`, `algorithms`, `about`; the tree page is titled "Knowledge" and the algorithms page "Algorithms". Unchanged on purpose: the tree topic "Human Knowledge" under "Nature" (all topic paths use it), the address `/human-knowledge`, and "human knowledge" in the site description and keywords.
- **asitime and asiedulab are not on this site (owner, 2026-12-31).** Both pages were removed. The content rules below still apply to the pictures, reels, and texts for Instagram and Threads; the finished files are kept in `RR_Database`, and nothing from them goes into `public/`.
- **Names are official and grammatically correct (owner's standing rule, 2027-01-01).** Applies to everything: every topic in the knowledge tree, the site text, and all social media content (titles, hashtags, pictures, covers, reels, Threads texts). Before adding a name, check it against an official source (a subject classification, the project's own website, or a professional association). Use the official name of a field ("Numerical Analysis," not "Numerical Methods") and the normal name of a thing ("Black Holes"). Never keep an unofficial name only because a published reel or picture used it. Write in title case, with a noun at the end, and use "&" between two parts. Write an abbreviation out and put the short form in parentheses: "Portable Document Format (PDF)." Exceptions: AI, DNA, RNA, and names that are used only in the short form, such as LaTeX.
- **Public names go in parentheses (owner's standing rule, 2027-01-01).** Applies to the same content. When most people know a topic better by another name, write the official name first and the public name after it in parentheses: "Tensor Analysis (Tensor Geometry)," "Aquaculture (Fish Farming)," "Gas Metal Arc Welding (MIG Welding)." Leave it out when the official name is also the best-known one. Put only a name there, not an explanation. In every reel, cover, and picture, the public name stands under the topic name or next to it: on a cover as a smaller line under the title, and in a reel in the first scene that shows the topic name. A hashtag cannot have parentheses, so it uses the official name (`#TensorAnalysis`). Older posts stay as they are unless the owner asks.
- **Ideas for reels (owner's standing rule, 2027-01-01).** They are in `RR_Database/reel-ideas/reel-ideas.txt`: the hashtag with the official name, and under it one to three short sentences about the idea of the reel, with the public name if the topic has one. If the idea came from a company or a person, a last line says "Inspiration: NAME". That line is only for the owner; the reel itself names no companies.
- **Always explain at high school level (owner's standing rule, 2026-12-28; level set on 2026-12-29).** "School students" means high school students, before they go to university, not younger children. Applies to everything and to every hashtag: site text, news, pictures, reels, covers, captions, and Threads texts. Use the real terms, and give the reason or the mechanism, not only the simple picture; numbers and simple formulas are fine when they help. Explain right away any word that high school does not teach. Keep sentences short and clear, and use an example from daily life when it helps. Keep the facts correct. People in the artwork look older than school students (owner, 2026-12-30): in pictures, reels, and covers, show mostly young adults, like first-year university students (about 18 to 20 years old), with grown-up body proportions, not children. This changes only how people look; the text stays at high school level. Show another age only when the story needs it, for example a real scientist, a teacher, or a child.
- **Everything goes under a hashtag (owner's standing rule, 2026-12-28).** New pictures, reels, and covers show the hashtag of their topic, like `#Physics`, in the place where the "asitime" and "asiedulab" wordmarks were. Do not use those two wordmarks in new artwork. Write a hashtag without spaces (`#QuantumMechanics`), because it ends at the first space. The `#` always has its own freestyle color, clearly visible and different from the word; use the same color across that topic's picture, cover, and reel. The date stays, in the color of the word. End the Threads text with the same hashtag. Folders and file names keep "asitime" and "asiedulab". Older work stays as it is unless the owner asks.
- **Every Threads text says "AI content" (owner's standing rule, 2026-12-29).** Applies to every hashtag. Put the line `AI content` near the end of the text, just above the hashtag, so the hashtag stays last. It counts toward the 500-character limit. Medical topics keep their own line, "Made with AI. Not medical advice.", on the pictures and videos.
- **asitime news names no companies (owner's standing rule, 2026-12-21).** Never mention company or news-outlet names anywhere in asitime news: text, pictures, reels, captions. Where a text names a source, the line is just "Internet" (plain text, no link).
- **No source text inside videos (owner's standing rule, 2026-12-21).** Never put any source line ("Source: ...", "Internet sources" or similar) inside any video or reel, under any hashtag.
- **asitime news artwork is free-form (owner's standing rule, 2026-12-20).** When creating asitime news, the pictures and videos do NOT follow the site's design rules (palette tokens, DM Sans/JetBrains Mono, house style): be creative and pick the look, fonts and colours each story needs. Video length is not capped at 20 s; set it by what the story needs. Keep the topic hashtag and the date at the top, keep the text plain-language, keep all artwork, fonts and music original or properly licensed. Confirmed 2026-12-21: every news video is freestyle with no fixed or carried-over style (not the 21 Dec 3D look, not any earlier look); the content of each story decides the style. Added 2026-12-22 (owner): the news is current, so the look must feel modern, never retro or dated, and should not resemble the previous 2-3 news entries or the asiedulab Learning Theory artwork. Text in videos must be easy to read (owner, 2026-12-22): no fast-running number counters, one short message at a time, each held about 3 s or longer.
- **Every asitime news text is also checked for Threads (owner's standing rule, 2026-12-25).** A Threads post holds at most 500 characters, counting the title, spaces and line breaks. If title plus news text is longer, write a compressed version (aim for 480 or fewer) and save it as `asitime-YYYY-MM-DD-threads.txt`, next to that day's other Instagram files (test folder first). Keep the title, the key facts and the new job; same rules as the news text: no company names, no ASI line, plain American English. If the full text already fits, no extra file is needed.
- **The hashtag and the date never share the content text color (owner's standing rule, 2026-12-23).** In every asitime news picture, reel and cover, the hashtag and the date use a different, clearly visible color from the news text (e.g. gold next to white text). Pick the color from the story's own palette.
- **asitime news always considers new jobs (owner's standing rule, 2026-12-25).** For every asitime news story, check whether it points to a new job for people and say which job and what the person does ("New job for people: AI tester"), in the text and, where it fits, in the picture and reel. Back it with real job data or job ads; if no real new job exists, say nothing rather than invent one.
- **Every asitime video ends with the new job for people (owner's standing rule, 2026-12-25).** The last scene of every asitime reel is the "New job for people" card (job name and what the person does), held long enough to read; no title or other scene comes after it. If a story has no real new job behind it, tell the owner before making the video.
- **asitime news never says "a step toward ASI" (owner's standing rule, 2026-12-25).** No line such as "another step toward ASI" in the text, pictures, reels or captions: being in asitime already means that. Older entries stay as they are unless the owner asks.
- **American English, and always check grammar (owner's standing rule, 2026-12-21).** All visible text on the site and in artwork uses American spelling and is checked for grammar and spelling before it ships.
- **Every reel cover must fit the Instagram main page (owner's standing rule, 2026-12-25).** Applies to every hashtag. Covers are 1080x1920, but the profile grid shows only the centered 3:4 part (1080x1440, y 240 to 1680). Keep the hashtag, date, all text and the main artwork between about y 300 and y 1620; only background may go outside. Before saving, check the cover both in full and cropped to y 240-1680.
- **Every reel must also fit the middle 3:4 part of the screen (owner's standing rule, 2026-12-25).** Applies to every hashtag. Reels stay 1080x1920, but in every scene keep the hashtag, date, all text and the main action between about y 300 and y 1620, because Threads crops a reel to about y 240-1680 when it is posted next to a picture. One file then works for Reels, the profile grid and Threads; do not make a separate Threads video. Check each scene cropped to y 240-1680 before rendering.
- **Every reel must be slow enough to read (owner's standing rule, 2026-12-29).** Applies to every hashtag. Keep each text on screen for about 5 seconds or more, and longer when it has more than about 10 words (about 8 seconds for 13 words). Show only one short message at a time, in large letters, and do not add extra labels that compete with it. While people read, keep the picture calm; fast moves and zooms come only at the end of a scene, when the text is already read. If the story needs more time, make the reel longer (the first one, `#ParticlePhysics`, is 87 seconds) or cut words; never make the text faster. Older reels stay as they are.
- **Daily test folders (owner's standing rule, 2026-12-25; updated 2027-01-01).** For each working day, create one folder for asitime and one for asiedulab, named `asitime-test-YYYY-MM-DD` and `asiedulab-test-YYYY-MM-DD`, directly in `RR_Database/asitime/` and `RR_Database/asiedulab/`. Put every new version made that day there (pictures, covers, reels, with clear names such as `-v1`, `-v2`) until the owner chooses. After he says "use it", copy his choice to the folder of its year, month, and week and check that the copy is complete. Then delete the files in the test folder, and the folder too if it is empty.
- **Folders by year, month, and week (owner, 2027-01-01).** The finished files of asitime and asiedulab are sorted by the date in their name, for example `RR_Database/asiedulab/2027/01-january/week-1-days-01-07/`. Week 1 is always days 1 to 7 of the month, week 2 is days 8 to 14, week 3 is days 15 to 21, week 4 is days 22 to 28, and week 5 is the rest. File names always carry the date and no version number: `asitime-YYYY-MM-DD-reel.mp4`, `asiedulab-YYYY-MM-DD-<topic>-reel.mp4` (same for `-reel-cover.jpg`, `-instagram.jpg`, `-threads.txt`, `-music.mp3`).
- **asiedulab artwork always shows the current date (owner's standing rule, 2026-12-25; replaces the earlier no-date rule).** Put the creation date on every asiedulab picture, reel and cover, in the same format as asitime news ("25 December 2026"), in the color of the hashtag word. One exception (owner, 2026-12-26): the topic "Nature" has no hashtag, wordmark or date; this does not apply to other topics.
- **Medical and health topics carry an AI note (owner's standing rule, 2026-12-26).** Applies to asitime and asiedulab. Every picture, reel and reel cover about medicine or health shows the line "Made with AI. Not medical advice." in small, readable text: at the bottom of pictures and covers, and in the last scene of reels (inside y 300 to 1620).

## History

The change log lives in [`docs/HISTORY.md`](./docs/HISTORY.md). Read it only when you need the background of a past change.
