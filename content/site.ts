// All text, numbers, and settings for the site live in this one file.
// Anything that starts with "[TODO" shows up highlighted in yellow on the page
// until you replace it. See MORNING_QUESTIONS.md for the full list.

export const site = {
  name: "Jaden Oca",
  legalName: "Jaden Oca Media LLC",
  metaTitle: "Jaden Oca",
  // Shown in Google results and link previews. Jaden's own words from the hero (2026-12-04).
  metaDescription:
    "For stuck creators who want to find their unique edge. You need a mentor who understands how to turn your story into an edge.",
  // The domain this goes live on.
  url: "https://www.jadenoca.com",
  // Instagram handle without the @. Empty = footer shows a TODO instead of a link.
  instagramHandle: "jadeneoca",
  // Free call for budgets of $1,000+: his "1:1 Content Strategy call" (Jaden, 2026-12-04).
  calendlyUrl: "https://calendly.com/contact-jadenoca/30min",
  // Formspree endpoint, e.g. "https://formspree.io/f/abcdwxyz".
  // Empty = submissions are NOT stored anywhere (the form still moves on to Calendly).
  formEndpoint: "https://formspree.io/f/xbgyravn",
};

// Page order (Jaden, 2026-12-03, modeled on topcreatorreserve.com):
// headline, VSL, deliverables, my story, testimonials, then the book-a-call form.

export const hero = {
  // All of this is Jaden's own words, used as written (2026-12-04). Only change: "->" became an arrow.
  eyebrow: "For stuck creators who want to find their unique edge",
  headline: "Your story is your unfair advantage. You just don't know how to tell it.",
  // Under the headline, one line per client. The first word of each line is shown bold (the client's name).
  proof: [
    "Will grew 2,000 \u2192 3,000 followers as a Chinese Ecom owner.",
    "Dane went viral as an ex-D1 basketball player and made $11k from UGC.",
    "Yachi went from stuck at 100 to 1,700 within 30 days after making robotics content.",
    "Remaster went from 10 to 6,000 followers after talking about public speaking.",
    "Vish went from 5,000 to 10,000 followers after leaning into startups and storytelling.",
    "Eric hit 1.4k followers with comedic Mandarin lessons.",
  ],
};

// The VSL plays from a file: drop it in public/ as vsl.mp4 (or .webm / .mov).
// Optional cover image: public/vsl-poster.jpg (or .png). No file = a placeholder box.

// One offer only (Jaden, 2026-12-03: "lets just do coaching only").
// Spots left are typed in by hand. Update when a spot fills.
export const offer = {
  name: "Consulting",
  spotsLeft: 5,
  // From Jaden, 2026-12-03. He asked not to say "You execute".
  included: [
    "1-hour onboarding call to map out your 90-day success roadmap",
    "12 weekly 30-minute 1:1 check-ins",
    "24/7 text access",
  ],
};

// My story. Jaden's own words (2026-12-04), used as written. The only change: "than can be" in his
// last section became "that can be" (a typo).
export const story = {
  headline: "How I got here",
  paragraphs: [
    "One year ago, I was posting every single day, copying \"viral hooks,\" but after 204 posts, only had 200 followers.",
    "I spent months making basic personal finance videos, but only after I talked about my niche interest in statistics did I go viral for the first time and hit 3,000 followers.",
    "That day I realized that when you lean into your unique edge, you compete in a lane of 1.",
    "In June 2026, I left my corporate job and went all in on content creation.",
    "I combined my analytical approach with a deep understanding of human psychology to go viral and convert in different formats and in different niches, from statistics, to psychology, to storytelling.",
    "I am now a creative strategist for clients with over 2M in combined followers, and have coached multiple students to gain 1,000s of followers and earn multiple 5-figures from their brand.",
  ],
  // Closing part, with its own heading, just before the testimonials.
  comeIn: {
    headline: "Here's where you come in",
    paragraphs: [
      "Everyone has a story or niche interest that can be turned into content, you just don't know how.",
      "When you combine an understanding of the analytics and human behavior, we turn your story into winning reels over and over. I help you get there.",
    ],
  },
};

// Profile card in the story (Jaden, 2026-12-04, replacing the then/now photos). Picture: public/jaden.jpg.
// The follower counts are his text as written. Links are the ones he sent.
export const profile = {
  name: "Jaden Oca",
  // The handle comes from site.instagramHandle.
  stats: [
    { value: "40k+", label: "Instagram" },
    { value: "70k+", label: "across platforms" },
  ],
  links: [
    { label: "Instagram", href: "https://www.instagram.com/jadeneoca" },
    { label: "TikTok", href: "https://www.tiktok.com/@jadeneoca" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UC7iVpysHZfo2Ew3-wUzZJWg" },
    { label: "Facebook", href: "https://www.facebook.com/1223294020867512" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jadeneoca" },
  ],
};

// Video testimonials. Names and results are Jaden's own list (2026-12-04), which overrides the
// earlier "Doby is the only client named" rule for these six. Units checked against what each
// client says in their video. Videos and cover frames: public/testimonial-videos/<video>.mp4/.jpg
// (compressed from his Drive folder). Will's was filmed sideways; the card crops it to the
// centre (his face stays in frame), and full screen shows the whole picture.
export type Testimonial = {
  name: string;
  result: string;
  context?: string;
  video: string;
};

export const testimonials: Testimonial[] = [
  { name: "Will", result: "2,000 → 3,000 followers", context: "after being stuck for years", video: "will" },
  { name: "Dane", result: "$0 → $11k", context: "in two months", video: "dane" },
  { name: "Yachi", result: "100 → 1,700 followers", video: "yachi" },
  { name: "Remaster", result: "10 → 6,000 followers", video: "remaster" },
  { name: "Vish", result: "5,000 → 10,000 followers", video: "vish" },
  { name: "Eric", result: "15 → 1,400 followers", video: "eric" },
];

// Verified numbers from Jaden, kept here for reuse (the case study pages were removed 2026-12-04):
// - An unnamed client: top trial reel 110,807 views and 2,781 follows; 5 posts total about 360K views and 8,565 follows.
// - His own Instagram: 41.2K followers, reels at 280K and 1M views.
// Doby, an unnamed creator, and the case study text were never filled in.

// Book-a-call qualification (Jaden, 2026-12-04): one question at a time, no revenue question.
// Question wording is Jaden's. "invest" was added to the last one (his message read
// "how much would you be willing to reach those goals").
export const qualify = {
  followerOptions: ["0-1,000", "1,000-10,000", "10,000-100,000", "100,000+"],
  occupationOptions: [
    "Student",
    "Not employed",
    "Working part time",
    "Working full time",
    "Full time creator/founder",
  ],
  budgetQuestion: "If we worked together, how much would you be willing to invest to reach those goals?",
  budgetOptions: ["$0-$1,000", "$1,000-$5,000", "$5,000+"],
  // Picking this budget skips the free call and offers the paid 30-minute call instead.
  downsellBudget: "$0-$1,000",
};

// The paid call shown to the lowest budget: Jaden's "1:1 Consulting Call" in Calendly (30 min,
// $197 in its own description, set 2026-12-04). The site itself never shows the price (his call).
export const paidCall = {
  title: "30-minute 1:1 call",
  calendlyUrl: "https://calendly.com/contact-jadenoca/1-1-consulting-call",
};
