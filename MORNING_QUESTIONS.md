# Morning questions

Everything below goes in `content/site.ts` unless it says otherwise. Unfilled items show highlighted in yellow on the site. Most important first.

Page order since 2026-12-03 (your call, modeled on topcreatorreserve.com): headline, VSL, what you get, my story, testimonials, book a call. One offer only. Until the VSL file exists (you said tomorrow, 2026-12-05), the testimonials sit right under the headline instead; adding `public/vsl.mp4` and rebuilding moves them back to after the story on its own.

- [ ] **VSL video.** Save it as `public/vsl.mp4` (`.webm` or `.mov` also work), optional cover `public/vsl-poster.jpg`, then rebuild. Until the file exists the video block is hidden (no empty box shows), so the page runs headline, button, then "What you get". It plays from your own site; a YouTube or Vimeo link would need a small code and security-header change. Keep it small: the six testimonial videos total 46 MB, so aim for under about 50 MB (compress it first).
- [ ] **Last form question wording.** Your message read "how much would you be willing to reach those goals"; the form says "willing to invest to reach those goals". Change `qualify.budgetQuestion` if you meant something else.
- [ ] **Profile card (added 2026-12-04).** Shows your photo (`public/jaden.jpg`, cropped square from the Eiffel Tower selfie), "Jaden Oca", "@jadeneoca", "40k+ Instagram", "70k+ across platforms", and links to Instagram, TikTok, YouTube, Facebook and LinkedIn. The follower counts are your text; I can't verify them. You earlier said you do not do LinkedIn, so confirm you want that link. To remove a platform, delete its line in `profile.links`.
- [ ] **Story claims to double-check.** The story states 204 posts, 200 followers, 3,000 followers, June 2026, clients with over 2M combined followers, and multiple 5-figures. I used your numbers as written and have no way to verify them. I changed one typo ("than can be" to "that can be").
- [ ] **Testimonials: check names and numbers.** Six video cards matched to people by what they say on camera. Each caption is now your one-line result (2026-12-04), word for word; the same lines also run under the headline. You named all six, which overrides the earlier "Doby only" rule. Two lines differ from what the client says in their video: Dane's video says he went from 1,000 to 1,600 followers and landed a UGC deal (the $11k is your number), and Eric's video says 1,600 where your line says 1.4k. Edit in `testimonials` in `content/site.ts`; changing a line there changes it in both places.
- [ ] **Dane's video** shows his email on screen (from his Instagram bio) and ends with a swear. Fine to keep?
- [ ] **Client text screenshots (optional).** Drop into `public/testimonials/` and they show under the videos, 2 per row, in filename order (`01.png`, `02.png`). Blur names and photos first; the site does not blur anything. Nothing shows while the folder is empty.
- [ ] **Offer name.** You said "coaching only", and earlier "Lets call it consulting". The card now says **Consulting - 90 days** (your message on 2026-12-04; I read it as the title plus changing "map out your" to "build your" in the first bullet, so tell me if you meant something else). Change `offer.name` if you want "Coaching".
- [ ] **Spots left.** 5, typed in by hand in `offer.spotsLeft`. Nothing updates it automatically. Fine?
- [ ] **Verified numbers are off the site.** The case study pages are deleted (2026-12-04). Your 41.2K followers, 1M and 280K reels, and the client's 110,807 / 2,781 / ~360K / 8,565 are saved as a comment in `content/site.ts`. Want any of them in your story or under testimonials?
- [ ] **Free call questions repeat the form.** $1,000+ budgets now book your "1:1 Content Strategy call" (`30min`). Its Calendly questions still ask for the Instagram handle, annual revenue range, and 90-day goals, which the form already asks. Trim them in Calendly?
- [ ] **Paid call takes no payment up front.** The "1:1 Consulting Call" now says $197 payable over Venmo/Zelle (changed 2026-12-04). Calendly can collect payment at booking through Stripe if you connect it.
- [ ] **Labels I wrote.** "What you get", "My story", "Testimonials", "Book a call". Change any you want (in `app/page.tsx`).
- [ ] **Calendly colors.** The booking calendar is asked to match the dark site, but Calendly only honors that on paid plans. On a free plan it shows white.
- [ ] **Small confirms.** Site name shows as "Jaden Oca", footer shows "Jaden Oca Media LLC". Colors are your old site's (dark, blue `#5B8CFF`).

## No longer needed (removed 2026-12-03)

- Problem block, How it works step text, FAQ answers, results card labels, tier "who it's for" lines, hero stats row, Creative Strategy tier: all cut when the page moved to one offer and the new order.
- [x] Marquee descriptors (marquee removed; you called it an AI slop tell).
- [x] Instagram handle: `jadeneoca`.
- [x] Where on jadenoca.com: replaces the whole site. Old pages redirect to the homepage; the old site is git tag `portfolio-v1`.
- [x] Paid call price: $197, shown only in Calendly, never on the site (2026-12-04). Free call link: `30min`.
- [x] Case study pages: removed (2026-12-04).
- [x] Form storage: Formspree connected (2026-12-04), `xbgyravn`.
- [x] Link preview: description set to your hero line and share image is your photo (2026-12-04). It only shows once the site is live at www.jadenoca.com.
- [x] Then and now photos: dropped (2026-12-04), replaced by the profile card.
- [x] My story text: your words from 2026-12-04, used as written.
- [x] Headline, subline and top line: your words from 2026-12-04, used as written.
- [x] Under $1M gating: replaced by the budget question (2026-12-04). $0-$1,000 goes to the paid call.
- [x] Consulting items: 1-hour onboarding call to build your 90-day success roadmap, 12 weekly 30-minute check-ins, 24/7 text access ("You execute" removed at your request).
