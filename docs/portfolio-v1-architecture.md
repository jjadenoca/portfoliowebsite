# Portfolio v1: what jadenoca.com was before the landing page

On 2026-12-03 the landing page replaced the whole personal site. Jaden plans to build the
personal side again later. This file records how the old site was put together so it can
be brought back.

## Where the old code is

- **Git tag `portfolio-v1`** (commit `e324db5`, last deployed version). See any file with
  `git show portfolio-v1:<path>`, or check the whole thing out with
  `git worktree add ../portfolio-v1 portfolio-v1`.
- The full original notes are in `git show portfolio-v1:CLAUDE.md`. They are more detailed than this summary.
- **Work that was never committed** lives only in the original checkout,
  `~/Documents/Productivity App/portfolio` (branch `main`), as of 2026-12-03:
  - A `/coaching` sales page, `src/app/coaching/page.tsx`. It rendered from a `coaching`
    export in `content.ts`, and `coaching.status` ("waitlist" or "open") was the launch switch.
  - `src/components/site/WaitlistForm.tsx` and the API route `src/app/api/waitlist/route.ts`.
    The route sent signups through Resend or a webhook (env vars `RESEND_API_KEY`, `WAITLIST_TO`,
    `WAITLIST_FROM`, `WAITLIST_WEBHOOK_URL`) and returned 503 when neither was set.
  - Edits to `globals.css`, `work-with-me/page.tsx`, `BentoGrid.tsx`, and `content.ts`, plus two deleted logos.
  - An untracked `public/JadenOcaResume.pdf`. It was kept out of git on purpose because it holds personal info.

  None of this is in the tag. If it matters, commit it to its own branch before cleaning up that folder.

## Stack

Next.js 16 App Router, React 19, Tailwind v4 (`@tailwindcss/postcss`), TypeScript. Code
lived in `src/` (`src/app`, `src/components`, `src/lib`). It was a server-rendered app on
Vercel, not a static export, because it had an API route. The only extra dependency was
`lenis` (smooth scroll).

## Routes

| Route | What it was | In nav? |
| --- | --- | --- |
| `/` | "Overview": one `BentoGrid` of tiles (identity, Galton board, quote, stats, timeline, brands, a CTA banner) | yes |
| `/luck` | "Luck Simulation": interactive pseudo-3D particle field (`LuckLab.tsx`, canvas 2D, no 3D lib, four sliders: reach, allocation, edge, tempo) | yes |
| `/work-with-me` | Two funnel cards: brand deals (Beacons media kit link) and 1:1 coaching (links to `/coaching`) | yes, as the button |
| `/coaching` | Coaching sales page (uncommitted, see above) | no, linked from work-with-me |
| `/ugc` | UGC accounts and brand collabs | no |
| `/ai-daily` | Retired terminal-style AI news digest, built from `content/ai-daily/*.md` | no |

These old paths now redirect to `/` (temporary redirects in `vercel.json`). Remove a redirect when its page comes back.

## How it was organised

- **All content lived in one file, `src/lib/content.ts`.** The `creator` export had the handle,
  follower count, socials, UGC accounts, brands (Monarch Money, Blossom Social, Higgsfield AI,
  Finvest), contact email, bio, media kit URL, and timeline. The old resume exports were unused but kept.
- **Layout chrome** (`src/app/layout.tsx`): `SmoothScroll` (Lenis), `RevealObserver` (adds
  `.is-visible` to any `.reveal` element as it scrolls in), `SiteNav` (sticky glass nav with three tabs).
- **Home** = `src/components/site/BentoGrid.tsx`, a 12-column grid of tiles, plus a slim
  `CtaFooter` (copyright and socials). `GaltonBoard.tsx` was the animated bell-curve tile.
  `Timeline.tsx` rendered `creator.timeline`.
- **Shared pieces**: `SocialLinks` (inline SVG icons), `BinomialCalculator`, `HabitTransfer`,
  `UgcHero`, `UgcAccountCard`, `BrandCollabGrid`.
- **Retired but kept** in the tag: `src/components/terminal/*`, `src/lib/aiDaily.ts`, and older
  `Hero`/`Nav`/`Footer`/`Projects`/`Experience`/`Education`/`Activities` components.
- **Images**: headshot `public/headshot.jpeg` (also used as favicon and social preview),
  brand logos `public/logos/brands/*.png`.

## Look ("Tiles", dark bento glass)

Dark background `#0B0C0F`, translucent rounded glass tiles (22px radius, backdrop blur), one
blue accent `#5B8CFF`, white pill buttons. All headings, nav, and button labels were rendered
lowercase in CSS. Fonts: Bricolage Grotesque (display), Plus Jakarta Sans (body), Space Mono
(small labels). Sections were kept vertically tight on purpose. Note: Jaden's standing rule is
that each new project gets a fresh design, so this look belongs to the old site only.

## Security setup

Security headers lived in `next.config.ts` (`headers()`): a strict CSP that blocked all
third-party scripts and iframes, HSTS, `nosniff`, `X-Frame-Options: DENY`, Referrer-Policy,
and Permissions-Policy. The landing page keeps the same headers in `vercel.json` (because a
static export cannot use `headers()`), with only Calendly (iframe) and Formspree (form posts) allowed through.

## Bringing the personal side back

The landing page is a static export, so it cannot have API routes. The simplest way back:

1. Remove `output: "export"` from `next.config.ts` (Vercel runs Next.js natively; nothing else needs to change).
2. Restore the pages you want from the tag into `app/` (for example
   `git checkout portfolio-v1 -- src/app/luck src/components/site/LuckLab.tsx`, then move them
   from `src/` into the root folders this project uses).
3. Delete the matching redirect in `vercel.json`, and give the restored pages the new design rather than the old one.
