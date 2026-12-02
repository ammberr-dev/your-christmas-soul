# The Christmas Within 2026

An interactive Christmas story in 13 questions, inspired by *A Christmas Carol*. Built as a static, mobile-first Next.js app with no backend and no database.

## Stack

- Next.js 16 App Router · static export (`output: "export"`)
- React 19 · TypeScript strict
- Tailwind CSS 4
- Content generated from CSV (`content/quiz-13q.csv`)
- Client-side scoring + `localStorage` save/resume
- Cloudflare Pages target

## Run locally

This repo expects **Node 22**. The machine default is older, so use `nvm`:

```bash
nvm use
npm install
npm run dev
```

Other commands:

```bash
npm run build          # writes ./out
npm run typecheck      # tsc --noEmit
npm test               # scoring + content tests
npm run content:import # regenerate src/content/questions.generated.ts
npm run og:generate    # regenerate public/og/*.png
npm run icons:generate # regenerate app + PWA icons
```

## Routes

| Route | Purpose |
|---|---|
| `/` | Cover screen + optional name step, language toggle, resume |
| `/play/` | 69 scene runtime (56 narrative beats + 13 questions) |
| `/result/[soul]/` | 8 statically generated result pages |
| `/privacy/`, `/credits/` | Static legal/credit pages |
| `/sitemap.xml`, `/manifest.webmanifest` | Generated SEO + PWA metadata |

The cover and name entry are two separate steps on `/`, so the full experience is **71 screens**: 2 intro + 56 beats + 13 questions.

Result pages are statically generated for all 8 souls with their own OG image, and also work as generic share landing pages when the visitor has no matching local result.

## Content pipeline

```
content/quiz-13q.csv
        │
        ▼
scripts/import-content.ts  ──►  src/content/questions.generated.ts
        │
        ▼
validation (counts, souls, points, chapters)
```

The importer fails the build if:

- there are not exactly 13 questions / 65 options / 17 points
- Q10–Q13 are not the only 2-point questions
- any option maps to an unknown soul
- any question does not have 5 distinct souls
- any soul has fewer than 8 or more than 9 options
- any of the four question chapters is missing a soul

Narrative beats live in `src/content/story.ts`. They are validated by `tests/content.test.ts` for bilingual copy, unique IDs, chapter counts, and flow references.

## Scoring

- Q1–Q9 = 1 point each
- Q10–Q13 = 2 points each
- Max 17
- Primary = highest total
- Secondary = second highest
- Tie-break: total → Q10–Q13 subtotal → Q13 Soul → Q7–Q9 subtotal → canonical soul order

The canonical fallback order is exported from `src/content/souls.ts` (`SOUL_IDS`):

`fairy → gingerbread → nutcracker → reindeer → santa → snowman → elf → tree`

`fallbackUsed` is true when the final order between adjacent souls required that canonical fallback. Tests cover every tie-break layer plus a full tie.

> Do not show raw “x / 20” scores in the UI. Maximum per soul is 11, and total is 17.

## Data and privacy

- Answers, name and result live only in `localStorage`.
- Share links contain only the soul ID. The optional name is passed in the URL hash (`#n=`) and is never sent to a server.
- Share card image is generated client-side with `html-to-image`.
- No analytics are bundled yet.

## Deploy to Cloudflare Pages

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Output directory | `out` |
| Node version | `22` |
| Environment | `NODE_VERSION=22`, `NEXT_PUBLIC_SITE_URL=https://your-domain.com` |

`public/_headers` adds security headers and long-lived caching for `/_next/static/*`.

`NEXT_PUBLIC_SITE_URL` drives canonical URLs, `sitemap.xml`, and absolute OG image URLs. Set it to the production domain before the final deploy.

## Known gaps before launch

- Narrative English/Thai copy needs an editorial pass (currently strong first drafts).
- Scene art and soul emblems are CSS/emoji placeholders; OG images are generated.
- Ambient audio and SFX are not bundled yet.
- Share card rendering needs testing inside LINE / Facebook / Instagram in-app browsers.
- Analytics/event tracking is not wired.
- Final domain still needs to be set in `NEXT_PUBLIC_SITE_URL`.
