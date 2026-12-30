"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Only enhance the buttons. The server sends the complete article, including code. */
export function CodeTools({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!navigator.clipboard?.writeText || !root.current) return;

    const buttons = root.current.querySelectorAll<HTMLButtonElement>("[data-copy-code]");
    const controller = new AbortController();
    buttons.forEach((button) => {
      const code = button.closest(".ghd-code")?.querySelector("pre code");
      if (!code) return;
      button.disabled = false;
      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(code.textContent ?? "");
          button.textContent = "Copied";
        } catch {
          button.textContent = "Copy failed";
        }
      }, { signal: controller.signal });
      button.addEventListener("blur", () => {
        button.textContent = "Copy code";
      }, { signal: controller.signal });
    });
    return () => controller.abort();
  }, [children]);

  return <div ref={root}>{children}</div>;
}
