/** @vitest-environment jsdom */

import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/posthog", () => ({
  posthog: { identify: vi.fn() },
  trackEvent: vi.fn(),
}));

vi.mock("@/lib/autoblogwriter", () => ({
  getAllPosts: vi.fn(async () => []),
}));

const { default: NewsletterPage } = await import("@/app/newsletter/page");

describe("/newsletter page", () => {
  it("renders coming soon waitlist content and form controls", async () => {
    render(await NewsletterPage());

    expect(screen.getByText(/Coming soon/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /growth engineering newsletter for developers/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /Email address/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Join the waitlist/i })).toBeInTheDocument();
  });
});
