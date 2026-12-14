"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { offer, qualify, site } from "@/content/site";

// All seven on one screen (Jaden, 2026-12-13; it was one question at a time before; phone number and email added the same day).
// The invest/budget question was removed the same day, so everyone goes to the free call.
// (The paid-call routing is still in content/site.ts as qualify.downsellBudget and paidCall.)

type Key = "name" | "instagram" | "email" | "phone" | "followers" | "occupation" | "goal";
type Answers = Record<Key, string>;

type Question =
  | { key: Key; kind: "text"; label: string; autoComplete?: string; placeholder?: string; inputType?: string }
  | { key: Key; kind: "long"; label: string }
  | { key: Key; kind: "choice"; label: string; options: string[] };

const questions: Question[] = [
  { key: "name", kind: "text", label: "Name", autoComplete: "name" },
  { key: "instagram", kind: "text", label: "Instagram handle", placeholder: "@" },
  { key: "email", kind: "text", label: "Email", autoComplete: "email", inputType: "email" },
  { key: "phone", kind: "text", label: "Phone number", autoComplete: "tel", inputType: "tel" },
  { key: "followers", kind: "choice", label: "Current follower count on Instagram", options: qualify.followerOptions },
  { key: "occupation", kind: "choice", label: "What is your occupation?", options: qualify.occupationOptions },
  { key: "goal", kind: "long", label: "Where do you want to be with content in 90 days?" },
];

const empty: Answers = { name: "", instagram: "", email: "", phone: "", followers: "", occupation: "", goal: "" };

const label = "block text-base font-medium text-ink";
const field =
  "mt-2 w-full rounded-xl border border-line bg-white px-4 py-2.5 text-base font-normal text-ink outline-none transition placeholder:text-muted hover:border-ink/30 focus:border-accent focus:ring-2 focus:ring-accent/30";
// Option chips are real radio buttons (hidden), so the browser handles "required" and keyboard use
const chip =
  "flex cursor-pointer items-center rounded-xl border border-line bg-white px-4 py-2.5 text-base text-text transition hover:border-ink/30 peer-checked:border-accent peer-checked:bg-accent/15 peer-checked:text-ink peer-focus-visible:ring-2 peer-focus-visible:ring-accent/40";

function calendlySrc(url: string, name: string, email: string) {
  const host = typeof window === "undefined" ? "" : window.location.host;
  const params = new URLSearchParams({
    embed_type: "Inline",
    embed_domain: host,
    hide_gdpr_banner: "1",
    // Colors only apply on paid Calendly plans; otherwise the calendar stays white
    background_color: "ffffff",
    text_color: "1c1917",
    primary_color: "d63f36",
  });
  if (name) params.set("name", name);
  if (email) params.set("email", email);
  return `${url}?${params.toString()}`;
}

export default function ApplyForm() {
  const [answers, setAnswers] = useState<Answers>(empty);
  const [booked, setBooked] = useState(false);
  const [sending, setSending] = useState(false);
  const submitted = useRef(false);

  // After sending, bring the calendar into view
  useEffect(() => {
    if (!submitted.current || !booked) return;
    document.getElementById("apply")?.scrollIntoView();
  }, [booked]);

  async function finish(final: Answers) {
    setSending(true);
    if (site.formEndpoint) {
      try {
        await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...final, offer: offer.name, sentTo: "free call" }),
        });
      } catch {
        // If storing fails, still let them book. Calendly collects their name and email.
      }
    } else {
      console.warn("No formEndpoint set in content/site.ts. This submission was not stored.");
    }
    setSending(false);
    submitted.current = true;
    setBooked(true);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (sending) return;
    const trimmed = Object.fromEntries(
      Object.entries(answers).map(([k, v]) => [k, v.trim()]),
    ) as Answers;
    void finish(trimmed);
  }

  if (booked) {
    return (
      <div>
        <h3 className="font-display text-2xl font-medium leading-tight">Pick a time</h3>
        <iframe
          title="Book a call on Calendly"
          src={calendlySrc(site.calendlyUrl, answers.name, answers.email)}
          className="mt-4 h-[1050px] w-full rounded-xl border border-line sm:h-[720px]"
        />
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      {questions.map((q) =>
        q.kind === "choice" ? (
          <fieldset key={q.key} disabled={sending}>
            <legend className={label}>{q.label}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {q.options.map((option) => (
                <label key={option} className="relative">
                  <input
                    type="radio"
                    name={q.key}
                    value={option}
                    required
                    checked={answers[q.key] === option}
                    onChange={() => setAnswers({ ...answers, [q.key]: option })}
                    className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  />
                  <span className={chip}>{option}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : (
          <label key={q.key} className={label}>
            {q.label}
            {q.kind === "long" ? (
              <textarea
                className={field}
                name={q.key}
                rows={3}
                required
                disabled={sending}
                value={answers[q.key]}
                onChange={(e) => setAnswers({ ...answers, [q.key]: e.target.value })}
              />
            ) : (
              <input
                className={field}
                type={q.inputType ?? "text"}
                name={q.key}
                autoComplete={q.autoComplete}
                placeholder={q.placeholder}
                autoCapitalize={q.key === "instagram" || q.key === "email" ? "none" : undefined}
                autoCorrect={q.key === "instagram" || q.key === "email" ? "off" : undefined}
                required
                disabled={sending}
                value={answers[q.key]}
                onChange={(e) => setAnswers({ ...answers, [q.key]: e.target.value })}
              />
            )}
          </label>
        ),
      )}

      <button type="submit" disabled={sending} className="btn w-full sm:w-auto">
        {sending ? "Sending..." : "Book a call"}
      </button>

      {!site.formEndpoint && (
        <p className="text-sm">
          <mark className="todo">[TODO: form storage not connected, see MORNING_QUESTIONS.md]</mark>
        </p>
      )}
    </form>
  );
}
