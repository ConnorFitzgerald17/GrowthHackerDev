/** @vitest-environment jsdom */

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { trackEventMock, identifyMock } = vi.hoisted(() => ({
  trackEventMock: vi.fn(),
  identifyMock: vi.fn(),
}));

vi.mock("@/lib/posthog", () => ({
  posthog: {
    identify: identifyMock,
  },
  trackEvent: trackEventMock,
}));

const { analyticsEvents } = await import("@/lib/analytics/events");
const { NewsletterWaitlistForm } = await import("@/components/newsletter-waitlist-form");

describe("NewsletterWaitlistForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  afterEach(() => {
    cleanup();
  });

  it("shows validation error for invalid email", async () => {
    render(<NewsletterWaitlistForm />);

    fireEvent.change(screen.getByRole("textbox", { name: /Email address/i }), {
      target: { value: "not-an-email" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Join the waitlist/i }));

    const input = screen.getByRole("textbox");
    expect(input).toHaveFocus();
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription(/Enter a valid email address/);
    expect(screen.getByRole("alert")).toHaveTextContent("Enter a valid email address.");
    fireEvent.change(input, { target: { value: "user@example.com" } });
    expect(input).toHaveAttribute("aria-invalid", "false");
    expect(screen.getByRole("alert")).toBeEmptyDOMElement();
  });

  it("tracks and identifies on valid submit", async () => {
    render(<NewsletterWaitlistForm source="newsletter_page" />);

    fireEvent.change(screen.getByRole("textbox", { name: /Email address/i }), {
      target: { value: "USER@Example.com " },
    });
    fireEvent.click(screen.getByRole("button", { name: /Join the waitlist/i }));

    await waitFor(() => {
      expect(identifyMock).toHaveBeenCalledWith("user@example.com", {
        email: "user@example.com",
        newsletter_waitlist: true,
      });
    });

    expect(trackEventMock).toHaveBeenCalledWith(
      analyticsEvents.NEWSLETTER_WAITLIST_SUBMITTED,
      expect.objectContaining({
        email: "user@example.com",
        source: "newsletter_page",
      }),
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      "You are on the waitlist for the newsletter launch.",
    );
  });

  it("shows fallback error if tracking fails", async () => {
    trackEventMock.mockImplementation((eventName: string) => {
      if (eventName === analyticsEvents.NEWSLETTER_WAITLIST_SUBMITTED) {
        throw new Error("posthog failed");
      }
    });

    render(<NewsletterWaitlistForm />);

    fireEvent.change(screen.getByRole("textbox", { name: /Email address/i }), {
      target: { value: "user@example.com" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Join the waitlist/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "We could not add you to the waitlist right now. Please try again.",
    );
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "false");
    expect(screen.getByRole("textbox")).toHaveValue("user@example.com");
  });
});
