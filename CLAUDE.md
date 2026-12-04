@AGENTS.md

# jadenoca.com

Jaden's offer landing page: one offer, Consulting (his 1:1 coaching), for creators stuck under 10K who
want to find their unique edge (his hero copy, 2026-12-04; the earlier $1M-$5M founder audience is gone from the page), Instagram short form. Creative Strategy was cut on 2026-12-03 ("lets just do coaching only"). Next.js 16 + Tailwind v4, static export to `out/`,
hosted on Vercel from this repo (`jjadenoca/portfoliowebsite`). A push to `main` deploys the live site.

- All copy and numbers: `content/site.ts`. Open items: `MORNING_QUESTIONS.md`.
- Security headers and redirects for the old URLs: `vercel.json` (a static export cannot use `headers()` in `next.config.ts`).
- Testimonial screenshots: `public/testimonials/`.

## Design (2026-12-03)

- **Colors are the old jadenoca.com palette, by Jaden's request:** dark `#0B0C0F` with faint blue
  glows, one blue accent `#5B8CFF`, blue pill buttons with white text (`#3566EE`, a deeper blue so white text passes contrast; Jaden, 2026-12-04), Bricolage Grotesque headings and Plus Jakarta Sans text.
  Tokens live at the top of `app/globals.css`.
- **Layout reference: topcreatorreserve.com** (Jaden, 2026-12-03: "i like mirroring after this site";
  replaces viewz.gg and contentacademy.io). One narrow, left-aligned column. Section order is his:
  headline, VSL, deliverables, my story, testimonials, then the book-a-call form. Mirror structure only,
  never its text.
- **The action is "Book a call"** (Jaden, 2026-12-03), never "Apply" or "Buy", and no prices anywhere. The paid call's price ($197) lives only in its Calendly description.
- **Book-a-call form** (Jaden, 2026-12-04): one question at a time (name, Instagram, followers, occupation,
  90-day goal, budget). The $0-$1,000 budget goes to the paid 30-minute call (`paidCall`, Calendly
  "1:1 Consulting Call"); everyone else to the free call (`site.calendlyUrl`, Calendly `30min`, the
  "1:1 Content Strategy call"). No revenue question.
- **Keep it simple** (his words). Run the `no-ai-design-slop` skill on any UI change. From the 2026-12-03 pass:
  - Cards are only for the offer, testimonials, and the form.
  - Cards get one border and a faint fill, with no shadows or blur.
  - The hero does not fade in.
  - Hover changes color only and never moves anything.
  - **No scrolling marquees or carousels.** Jaden called the name marquee "an AI slop tell" (2026-12-03) and it was removed. Don't bring one back, including for client texts.

## The old personal site

On 2026-12-03 this page replaced the personal portfolio, which Jaden will rebuild later.
How the old site worked, where its code is (git tag `portfolio-v1`), and how to bring pages
back: `docs/portfolio-v1-architecture.md`. Read it before adding any personal pages.
