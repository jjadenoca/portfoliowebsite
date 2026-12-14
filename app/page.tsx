import { Fragment, type ReactNode } from "react";
import ApplyButton from "@/components/ApplyButton";
import ApplyForm from "@/components/ApplyForm";
import ClientTexts from "@/components/ClientTexts";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import T from "@/components/T";
import Vsl from "@/components/Vsl";
import { hero, offer, profile, site, story, testimonials } from "@/content/site";

// Layout copied from originstory.cc (Jaden, 2026-12-14): a centered page. Tag, headline, video, button;
// then step 2 (what you get, the form); then proof, then a closing button. His words only: anything
// new that needs his copy is a [TODO] until he writes it.
const wrap = "mx-auto max-w-5xl px-5 sm:px-8";
const section = "py-10 sm:py-14";
const heading = "font-display text-3xl font-medium leading-tight sm:text-4xl";

// Puts the blue italic accent on one phrase, or on the last word when no phrase is given.
function Title({ text, phrase }: { text: string; phrase?: string }) {
  const start = phrase ? text.indexOf(phrase) : text.lastIndexOf(" ") + 1;
  if (start < 0) return <>{text}</>;
  const end = phrase ? start + phrase.length : text.length;
  return (
    <>
      {text.slice(0, start)}
      <em className="accent">{text.slice(start, end)}</em>
      {text.slice(end)}
    </>
  );
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </span>
  );
}

// One icon per included item, in the order of offer.included
const icons = [
  <Icon key="roadmap">
    <path d="M5 21V4" />
    <path d="M5 4h11l-2 4 2 4H5" />
  </Icon>,
  <Icon key="checkins">
    <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </Icon>,
  <Icon key="text">
    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12Z" />
  </Icon>,
];

function Mark({ yes }: { yes: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`mt-1 h-4 w-4 shrink-0 ${yes ? "text-accent" : "text-muted"}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {yes ? <path d="M2.5 8.5l3.5 3.5 7.5-8" /> : <path d="M4 4l8 8M12 4l-8 8" />}
    </svg>
  );
}

// "Is this for you?" lists. Not written yet, so these are placeholders (his words needed).
const forYou = {
  yes: [
    "[TODO: who this is for, line 1]",
    "[TODO: who this is for, line 2]",
    "[TODO: who this is for, line 3]",
  ],
  no: [
    "[TODO: who this is not for, line 1]",
    "[TODO: who this is not for, line 2]",
    "[TODO: who this is not for, line 3]",
  ],
};

// Set to true once the two lists above have his real lines (they are [TODO] placeholders now).
const showFit = false;

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* 1. Tag, headline, proof, steps, video, button */}
        <section className={`${wrap} pb-10 pt-10 text-center sm:pb-14 sm:pt-14`}>
          <p className="pill">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            {hero.eyebrow}
          </p>
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-[2.1rem] font-medium leading-[1.1] sm:text-5xl">
            <Title text={hero.headline} phrase="unfair advantage" />
          </h1>
          <div className="mt-6 flex items-center justify-center gap-3 text-sm text-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/jaden.jpg"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 rounded-full border border-line object-cover"
            />
            <span>
              {profile.stats.map((stat, i) => (
                <Fragment key={stat.label}>
                  {i > 0 && " · "}
                  <b className="font-semibold text-ink">{stat.value}</b> {stat.label}
                </Fragment>
              ))}
            </span>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="step">
              <b>1</b>Watch the video
            </span>
            <span className="step">
              <b>2</b>Book a call
            </span>
          </div>
          <Vsl />
          <ApplyButton className="mt-8" />
        </section>

        {/* 2. Step 2: what you get, then the form (the calendar shows after it) */}
        <div className={wrap}>
          <hr className="mx-auto max-w-4xl border-line" />
        </div>
        <section id="apply" className={section}>
          <div className={`${wrap} text-center`}>
            <p className="step">
              <b>2</b>Book a call
            </p>
            <h2 className={`mt-4 ${heading}`}>
              <Title text="What you get" />
            </h2>
            <p className="mt-3 text-sm text-muted">
              {offer.name} · {offer.spotsLeft} spots left
            </p>
            <ul className="mx-auto mt-8 grid max-w-4xl gap-4 text-left sm:grid-cols-3">
              {offer.included.map((item, i) => (
                <li key={item} className="tile p-6">
                  {icons[i]}
                  <p className="mt-4 text-[0.95rem] leading-snug text-ink">{item}</p>
                </li>
              ))}
            </ul>
            <div className="tile mx-auto mt-6 max-w-2xl p-6 text-left sm:p-8">
              <ApplyForm />
            </div>
          </div>
        </section>

        {/* 3. My story */}
        <section id="story" className={section}>
          <div className={`${wrap} text-center`}>
            <h2 className={heading}>
              <Title text={story.headline} />
            </h2>
            <div className="mx-auto mt-6 max-w-2xl space-y-3 text-left text-base text-text sm:text-lg">
              {story.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {/* Profile card: stands in for the old then/now photos */}
            <div className="tile mx-auto mt-8 max-w-2xl p-5 text-left sm:p-6">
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
                    <dd className="font-display text-2xl font-medium text-ink lining-nums">{stat.value}</dd>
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
                      className="inline-flex rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-text transition hover:border-accent/40 hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Testimonials: client videos with their result, then any client text screenshots */}
        <section id="testimonials" className={section}>
          <div className={`${wrap} text-center`}>
            <h2 className={heading}>
              <Title text="Testimonials" />
            </h2>
            <div className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-3 text-left sm:grid-cols-3 sm:gap-4">
              {testimonials.map((t) => (
                <figure key={t.video} className="tile flex h-full flex-col overflow-hidden">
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
              ))}
            </div>
            <div className="mx-auto max-w-3xl text-left">
              <ClientTexts />
            </div>
          </div>
        </section>

        {/* 5. Is this for you? Hidden until the lists are written (showFit below) */}
        {showFit && (
        <section id="fit" className={section}>
          <div className={`${wrap} text-center`}>
            <h2 className={heading}>
              <Title text="Is this for you?" phrase="you?" />
            </h2>
            <div className="mx-auto mt-8 grid max-w-4xl gap-4 text-left sm:grid-cols-2">
              {[
                { title: "This is for you if", items: forYou.yes, yes: true },
                { title: "It's not for you if", items: forYou.no, yes: false },
              ].map((col) => (
                <div key={col.title} className="tile p-6">
                  <h3 className="font-display text-xl font-medium">{col.title}</h3>
                  <ul className="mt-4 space-y-3 text-[0.95rem]">
                    {col.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Mark yes={col.yes} />
                        <span>
                          <T>{item}</T>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* 6. Closing: his "here's where you come in", then the button */}
        <section className={`${section} pb-14 sm:pb-20`}>
          <div className={`${wrap} text-center`}>
            <h2 className={heading}>
              <Title text={story.comeIn.headline} />
            </h2>
            <div className="mx-auto mt-6 max-w-2xl space-y-3 text-base text-text sm:text-lg">
              {story.comeIn.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <ApplyButton className="mt-8" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
