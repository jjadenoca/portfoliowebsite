import { Fragment } from "react";
import ApplyButton from "@/components/ApplyButton";
import ApplyForm from "@/components/ApplyForm";
import ClientTexts from "@/components/ClientTexts";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import T from "@/components/T";
import Vsl from "@/components/Vsl";
import { getVsl } from "@/lib/files";
import { hero, offer, profile, site, story, testimonials } from "@/content/site";

// One narrow, left-aligned column top to bottom (layout modeled on topcreatorreserve.com).
const column = "mx-auto max-w-2xl px-5 sm:px-8";
// Spacing scale (compact, 2026-12-13): 48/56px between sections, 20px from a heading to its content, 24px before a button.
const section = "py-6 sm:py-7";
const eyebrow = "text-sm text-muted";
const heading = "font-display text-2xl font-medium leading-tight sm:text-3xl";

function Check() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="mt-1 h-4 w-4 shrink-0 text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 8.5l3.5 3.5 7.5-8" />
    </svg>
  );
}

export default function Home() {
  // Jaden, 2026-12-04: until the VSL exists, testimonials sit right under the headline in its place.
  // Once public/vsl.mp4 is added they go back to after the story.
  const hasVsl = getVsl().src !== null;

  const testimonialsSection = (
    <>
      {/* Testimonials: client videos with their result, then any client text screenshots */}
        <section id="testimonials" className={section}>
          <div className={column}>
            <>
              <h2 className={heading}>Testimonials</h2>
            </>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {testimonials.map((t) => (
                <div key={t.video} className="h-full">
                  <figure className="tile flex h-full flex-col overflow-hidden">
                    <video
                      src={`/testimonial-videos/${t.video}.mp4`}
                      poster={`/testimonial-videos/${t.video}.jpg`}
                      controls
                      playsInline
                      preload="none"
                      aria-label={`${t.line.split(" ")[0]}'s testimonial video`}
                      className="aspect-[9/16] w-full bg-black object-cover"
                    />
                    <figcaption className="p-3 text-sm leading-snug text-muted">
                      <span className="font-semibold text-ink">{t.line.split(" ")[0]}</span>{" "}
                      {t.line.split(" ").slice(1).join(" ")}
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
            <ClientTexts />
          </div>
        </section>
    </>
  );

  return (
    <>
      <Header />
      <main>
        {/* 1. Headline + VSL. No fade-in, so the first screen is complete the moment it loads. */}
        <section className={`${column} pt-8 sm:pt-10 ${hasVsl ? "pb-6 sm:pb-7" : ""}`}>
          <p className={eyebrow}>{hero.eyebrow}</p>
          <h1 className="mt-3 font-display text-3xl font-medium leading-[1.1] sm:text-4xl">
            <T>{hero.headline}</T>
          </h1>
          <ApplyButton className="mt-6" />
          <Vsl />
        </section>

        {!hasVsl && testimonialsSection}

        {/* 2. Deliverables: the one offer */}
        <section id="offer" className={section}>
          <div className={column}>
            <>
              <h2 className={heading}>What you get</h2>
              <div className="tile mt-5 p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-medium text-ink">{offer.name}</h3>
                  <p className="shrink-0 text-sm text-muted">{offer.spotsLeft} spots left</p>
                </div>
                <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                  {offer.included.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <ApplyButton className="mt-6 w-full" />
              </div>
            </>
          </div>
        </section>

        {/* 3. My story, then "here's where you come in" */}
        <section id="story" className={section}>
          <div className={column}>
            <>
              <h2 className={heading}>{story.headline}</h2>
            </>
            <div className="mt-5 space-y-3 text-base text-text sm:text-lg">
              {story.paragraphs.map((p, i) => (
                <Fragment key={i}>
                  <p>{p}</p>
                </Fragment>
              ))}
            </div>
            {/* Profile card: stands in for the old then/now photos */}
            <>
              <div className="tile mt-6 p-5 sm:p-6">
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/jaden.jpg"
                    alt={profile.name}
                    width={96}
                    height={96}
                    className="h-16 w-16 shrink-0 rounded-full border border-line object-cover sm:h-20 sm:w-20"
                  />
                  <div>
                    <p className="font-display text-xl font-medium text-ink">{profile.name}</p>
                    <p className="text-muted">@{site.instagramHandle}</p>
                  </div>
                </div>
                <dl className="mt-5 flex gap-10 border-t border-line pt-5">
                  {profile.stats.map((stat) => (
                    <div key={stat.label}>
                      <dd className="font-display text-2xl font-medium text-ink">{stat.value}</dd>
                      <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
                    </div>
                  ))}
                </dl>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {profile.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex rounded-[10px] border border-line px-4 py-2 text-sm font-medium text-text transition hover:border-white/30 hover:text-ink"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </>
            <>
              <h2 className={`mt-10 sm:mt-12 ${heading}`}>
                {story.comeIn.headline}
              </h2>
            </>
            <div className="mt-5 space-y-3 text-base text-text sm:text-lg">
              {story.comeIn.paragraphs.map((p, i) => (
                <Fragment key={i}>
                  <p>{p}</p>
                </Fragment>
              ))}
            </div>
            <ApplyButton className="mt-6" />
          </div>
        </section>

        {hasVsl && testimonialsSection}

        {/* 5. Book a call (short form, then the Calendly calendar) */}
        <section id="apply" className={section}>
          <div className={column}>
            <>
              <h2 className={heading}>Book a call</h2>
            </>
            <>
              <div className="tile mt-5 p-5 sm:p-6">
                <ApplyForm />
              </div>
            </>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
