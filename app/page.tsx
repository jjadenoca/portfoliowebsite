import ApplyButton from "@/components/ApplyButton";
import ApplyForm from "@/components/ApplyForm";
import ClientTexts from "@/components/ClientTexts";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import T from "@/components/T";
import Vsl from "@/components/Vsl";
import { getVsl } from "@/lib/files";
import { hero, offer, profile, site, story, testimonials } from "@/content/site";

// One narrow, left-aligned column top to bottom (layout modeled on topcreatorreserve.com).
const column = "mx-auto max-w-2xl px-5 sm:px-8";
const section = "py-14 sm:py-20";
const eyebrow = "text-sm font-semibold text-accent";
const heading = "mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl";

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
        <section id="testimonials" className={hasVsl ? section : "pb-14 pt-10 sm:pb-20 sm:pt-12"}>
          <div className={column}>
            <Reveal>
              <p className={eyebrow}>Testimonials</p>
            </Reveal>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
              {testimonials.map((t, i) => (
                <Reveal key={t.name} delay={(i % 2) * 100}>
                  <figure className="tile overflow-hidden">
                    <video
                      src={`/testimonial-videos/${t.video}.mp4`}
                      poster={`/testimonial-videos/${t.video}.jpg`}
                      controls
                      playsInline
                      preload="none"
                      aria-label={`${t.name}'s testimonial video`}
                      className="aspect-[9/16] w-full bg-black object-cover"
                    />
                    <figcaption className="p-4">
                      <p className="font-display text-lg font-semibold leading-snug text-ink sm:text-xl">
                        {t.result}
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        {t.name}
                        {t.context && `, ${t.context}`}
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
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
        <section className={`${column} pt-12 sm:pt-20 ${hasVsl ? "pb-14 sm:pb-20" : ""}`}>
          <p className={eyebrow}>{hero.eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">
            <T>{hero.headline}</T>
          </h1>
          <ul className="mt-6 space-y-3 text-lg text-muted">
            {hero.proof.map((line) => {
              const [name, ...rest] = line.split(" ");
              return (
                <li key={line}>
                  <span className="font-semibold text-ink">{name}</span> {rest.join(" ")}
                </li>
              );
            })}
          </ul>
          <ApplyButton className="mt-8" />
          <Vsl />
        </section>

        {!hasVsl && testimonialsSection}

        {/* 2. Deliverables: the one offer */}
        <section id="offer" className={section}>
          <div className={column}>
            <Reveal>
              <p className={eyebrow}>What you get</p>
              <div className="tile mt-4 p-6 sm:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-3xl font-semibold">{offer.name}</h2>
                  <p className="shrink-0 text-sm font-semibold text-accent">{offer.spotsLeft} spots left</p>
                </div>
                <ul className="mt-6 space-y-3 border-t border-line pt-6">
                  {offer.included.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <ApplyButton className="mt-8 w-full" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3. My story, then "here's where you come in" */}
        <section id="story" className={section}>
          <div className={column}>
            <Reveal>
              <p className={eyebrow}>My story</p>
              <h2 className={heading}>{story.headline}</h2>
            </Reveal>
            <div className="mt-6 space-y-4 text-lg text-text">
              {story.paragraphs.map((p, i) => (
                <Reveal key={i}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
            {/* Profile card: stands in for the old then/now photos */}
            <Reveal>
              <div className="tile mt-10 p-6">
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/jaden.jpg"
                    alt={profile.name}
                    width={96}
                    height={96}
                    className="h-20 w-20 shrink-0 rounded-full border border-line object-cover sm:h-24 sm:w-24"
                  />
                  <div>
                    <p className="font-display text-2xl font-semibold text-ink">{profile.name}</p>
                    <p className="text-muted">@{site.instagramHandle}</p>
                  </div>
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-6">
                  {profile.stats.map((stat) => (
                    <div key={stat.label}>
                      <dd className="font-display text-3xl font-semibold text-ink">{stat.value}</dd>
                      <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
                    </div>
                  ))}
                </dl>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {profile.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex rounded-full border border-line px-4 py-2 text-sm font-semibold text-text transition hover:border-white/30 hover:text-ink"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal>
              <h3 className="mt-14 font-display text-2xl font-semibold leading-tight sm:text-3xl">
                {story.comeIn.headline}
              </h3>
            </Reveal>
            <div className="mt-4 space-y-4 text-lg text-text">
              {story.comeIn.paragraphs.map((p, i) => (
                <Reveal key={i}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
            <ApplyButton className="mt-8" />
          </div>
        </section>

        {hasVsl && testimonialsSection}

        {/* 5. Book a call (short form, then the Calendly calendar) */}
        <section id="apply" className={section}>
          <div className={column}>
            <Reveal>
              <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">Book a call</h2>
            </Reveal>
            <Reveal>
              <div className="tile mt-6 p-6 sm:p-8">
                <ApplyForm />
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
