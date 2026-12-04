"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { offer, paidCall, qualify, site } from "@/content/site";

// One question at a time (Jaden, 2026-12-04). Choice questions move on as soon as one is picked.
// The lowest budget goes to the paid 30-minute call; everyone else goes to the free call.

type Key = "name" | "instagram" | "followers" | "occupation" | "goal" | "budget";
type Answers = Record<Key, string>;

type Question =
  | { key: Key; kind: "text"; label: string; autoComplete?: string; placeholder?: string }
  | { key: Key; kind: "long"; label: string }
  | { key: Key; kind: "choice"; label: string; options: string[] };

const questions: Question[] = [
  { key: "name", kind: "text", label: "Name", autoComplete: "name" },
  { key: "instagram", kind: "text", label: "Instagram handle", placeholder: "@" },
  { key: "followers", kind: "choice", label: "Current follower count on Instagram", options: qualify.followerOptions },
  { key: "occupation", kind: "choice", label: "What is your occupation?", options: qualify.occupationOptions },
  { key: "goal", kind: "long", label: "Where do you want to be with content in 90 days?" },
  { key: "budget", kind: "choice", label: qualify.budgetQuestion, options: qualify.budgetOptions },
];

const empty: Answers = { name: "", instagram: "", followers: "", occupation: "", goal: "", budget: "" };

const field =
  "mt-4 w-full rounded-xl border border-line bg-bg px-4 py-3 text-base font-normal text-ink outline-none transition placeholder:text-muted hover:border-white/25 focus:border-accent focus:ring-2 focus:ring-accent/30";
// Picked option: blue border and a faint blue fill
const choice =
  "flex w-full items-center rounded-xl border border-line bg-bg px-4 py-3 text-left text-base text-text transition hover:border-white/25 focus-visible:ring-2 focus-visible:ring-accent/40 aria-pressed:border-accent aria-pressed:bg-accent/15 aria-pressed:text-ink";

function calendlySrc(url: string, name: string) {
  const host = typeof window === "undefined" ? "" : window.location.host;
  const params = new URLSearchParams({
    embed_type: "Inline",
    embed_domain: host,
    hide_gdpr_banner: "1",
    // Colors only apply on paid Calendly plans; otherwise the calendar stays white
    background_color: "0b0c0f",
    text_color: "e8e9eb",
    primary_color: "5b8cff",
  });
  if (name) params.set("name", name);
  return `${url}?${params.toString()}`;
}

export default function ApplyForm() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>(empty);
  const [outcome, setOutcome] = useState<"call" | "paid" | null>(null);
  const [sending, setSending] = useState(false);
  const inputRef = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const interacted = useRef(false);

  const q = questions[index];

  // Keep the form in view and put the cursor in the next text box, but never on first load
  useEffect(() => {
    if (!interacted.current) return;
    const top = document.getElementById("apply")?.getBoundingClientRect().top ?? 0;
    if (top < 0) document.getElementById("apply")?.scrollIntoView();
    inputRef.current?.focus({ preventScroll: true });
  }, [index, outcome]);

  async function finish(final: Answers) {
    setSending(true);
    const result = final.budget === qualify.downsellBudget ? "paid" : "call";
    if (site.formEndpoint) {
      try {
        await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...final, offer: offer.name, sentTo: result === "paid" ? "paid call" : "free call" }),
        });
      } catch {
        // If storing fails, still let them book. Calendly collects their name and email.
      }
    } else {
      console.warn("No formEndpoint set in content/site.ts. This submission was not stored.");
    }
    setSending(false);
    setOutcome(result);
  }

  function next(value: string) {
    interacted.current = true;
    const updated = { ...answers, [q.key]: value };
    setAnswers(updated);
    if (index < questions.length - 1) setIndex(index + 1);
    else void finish(updated);
  }

  function submitText(event: FormEvent) {
    event.preventDefault();
    const value = answers[q.key].trim();
    if (value) next(value);
  }

  if (outcome) {
    const paid = outcome === "paid";
    return (
      <div>
        <p className="text-sm text-muted">Last step</p>
        <h3 className="mt-2 font-display text-3xl font-medium leading-tight">
          {paid ? paidCall.title : "Pick a time"}
        </h3>
        <iframe
          title={paid ? "Book the paid call on Calendly" : "Book a call on Calendly"}
          src={calendlySrc(paid ? paidCall.calendlyUrl : site.calendlyUrl, answers.name)}
          className="mt-6 h-[1050px] w-full rounded-xl border border-line sm:h-[720px]"
        />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-3 text-sm text-muted">
        <span className="shrink-0">
          Question {index + 1} of {questions.length}
        </span>
        <span className="h-0.5 flex-1 bg-line">
          <span
            className="block h-full origin-left bg-accent transition-transform duration-500"
            style={{ transform: `scaleX(${(index + 1) / questions.length})` }}
          />
        </span>
      </div>

      {q.kind === "choice" ? (
        <fieldset className="mt-8" disabled={sending}>
          <legend className="font-display text-2xl font-medium leading-snug text-ink">{q.label}</legend>
          <div className="mt-4 space-y-2">
            {q.options.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={answers[q.key] === option}
                onClick={() => next(option)}
                className={choice}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>
      ) : (
        <form onSubmit={submitText} className="mt-8">
          <label className="block font-display text-2xl font-medium leading-snug text-ink">
            {q.label}
            {q.kind === "long" ? (
              <textarea
                ref={inputRef}
                className={field}
                name={q.key}
                rows={4}
                required
                value={answers[q.key]}
                onChange={(e) => setAnswers({ ...answers, [q.key]: e.target.value })}
              />
            ) : (
              <input
                ref={inputRef}
                className={field}
                type="text"
                name={q.key}
                autoComplete={q.autoComplete}
                placeholder={q.placeholder}
                autoCapitalize={q.key === "instagram" ? "none" : undefined}
                autoCorrect={q.key === "instagram" ? "off" : undefined}
                required
                value={answers[q.key]}
                onChange={(e) => setAnswers({ ...answers, [q.key]: e.target.value })}
              />
            )}
          </label>
          <button type="submit" className="btn mt-6 w-full sm:w-auto">
            Continue
          </button>
        </form>
      )}

      {sending && <p className="mt-4 text-sm text-muted">Sending...</p>}

      {index > 0 && !sending && (
        <button
          type="button"
          onClick={() => {
            interacted.current = true;
            setIndex(index - 1);
          }}
          className="mt-4 rounded-[10px] py-2 text-sm font-medium text-muted transition hover:text-ink"
        >
          ← Back
        </button>
      )}

      {!site.formEndpoint && (
        <p className="mt-6 text-sm">
          <mark className="todo">[TODO: form storage not connected, see MORNING_QUESTIONS.md]</mark>
        </p>
      )}
    </div>
  );
}
