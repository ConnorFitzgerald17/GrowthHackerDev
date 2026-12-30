"use client";

import { FormEvent, useEffect, useId, useState } from "react";
import { z } from "zod";

import { analyticsEvents } from "@/lib/analytics/events";
import { posthog, trackEvent } from "@/lib/posthog";

const emailSchema = z.string().trim().email("Enter a valid email address.");

type NewsletterWaitlistFormProps = {
  source?: string;
  className?: string;
};

export function NewsletterWaitlistForm({
  source = "newsletter_page",
  className,
}: NewsletterWaitlistFormProps) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => {
    trackEvent(analyticsEvents.NEWSLETTER_WAITLIST_VIEWED, { source });
  }, [source]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const parsedEmail = emailSchema.safeParse(email);
    if (!parsedEmail.success) {
      event.currentTarget.querySelector("input")?.focus();
      setState("idle");
      setErrorMessage(parsedEmail.error.issues[0]?.message ?? "Enter a valid email address.");
      return;
    }

    setState("submitting");

    try {
      const normalizedEmail = parsedEmail.data.toLowerCase();
      posthog.identify(normalizedEmail, {
        email: normalizedEmail,
        newsletter_waitlist: true,
      });

      trackEvent(analyticsEvents.NEWSLETTER_WAITLIST_SUBMITTED, {
        email: normalizedEmail,
        source,
      });

      setEmail("");
      setState("success");
    } catch {
      setState("error");
      setErrorMessage("We could not add you to the waitlist right now. Please try again.");
    }
  }

  const invalid = state === "idle" && Boolean(errorMessage);

  return (
    <form className={className} onSubmit={onSubmit} noValidate>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        Email address
      </label>
      <input
        id={id}
        name="email"
        type="email"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          setErrorMessage(null);
          setState("idle");
        }}
        placeholder="name@company.com"
        autoComplete="email"
        className="min-h-12 w-full rounded-md border border-muted bg-surface px-4 text-base text-foreground placeholder:text-muted aria-invalid:border-2 aria-invalid:border-foreground"
        aria-invalid={invalid}
        aria-describedby={errorMessage ? `${id}-error` : undefined}
        disabled={state === "submitting"}
        required
      />
      <button
        type="submit"
        className="ghd-button mt-3 min-h-12 w-full disabled:cursor-not-allowed disabled:opacity-70"
        disabled={state === "submitting"}
      >
        {state === "submitting" ? "Joining..." : "Join the waitlist"}
      </button>

      <div id={`${id}-error`} role="alert">
        {errorMessage && (
          <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed font-medium">
            <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full border font-mono">!</span>
            {errorMessage}
          </p>
        )}
      </div>
      <div role="status">
        {state === "success" && (
          <p className="mt-4 text-sm leading-relaxed font-semibold text-accent">
            You are on the waitlist for the newsletter launch.
          </p>
        )}
      </div>
    </form>
  );
}
