import { NewsletterCtaLink } from "@/components/newsletter-cta-link";

/** Waitlist call to action. The newsletter has not launched, so the copy says so. */
export function NewsletterSignup() {
  return (
    <section className="ghd-section ghd-signup grid items-center gap-6 lg:grid-cols-[1fr_auto]">
      <div>
        <h2 className="ghd-section-title">Get growth engineering playbooks by email</h2>
        <p className="mt-3 max-w-[62ch] leading-relaxed text-pretty text-muted">
          The GrowthHackerDev newsletter for developers and technical founders is not live yet.
          Join the waitlist to register your interest.
        </p>
      </div>
      <NewsletterCtaLink className="ghd-button justify-self-start" label="Join the waitlist" />
    </section>
  );
}
