"use client";

import {
  useEffect,
  useSyncExternalStore,
  type ReactElement,
} from "react";

import {
  THEME_STORAGE_KEY,
  type ThemeMode,
  isThemeMode,
} from "@/lib/theme";

const OPTIONS: Array<{ value: ThemeMode; label: string; icon: ReactElement }> = [
  {
    value: "light",
    label: "Light",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.5v2.5M12 19v2.5M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2.5 12H5M19 12h2.5M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7" />
      </svg>
    ),
  },
  {
    value: "dark",
    label: "Dark",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
        <path d="M20.5 14.4A8.5 8.5 0 119.6 3.5a7 7 0 0010.9 10.9z" />
      </svg>
    ),
  },
  {
    value: "system",
    label: "System",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
        <rect x="3" y="4" width="18" height="12" rx="1.8" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    ),
  },
];

const THEME_MODE_EVENT = "theme-mode-change";

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getStoredMode(): ThemeMode {
  if (typeof window === "undefined") {
    return "system";
  }

  const rawStored = localStorage.getItem(THEME_STORAGE_KEY);
  return isThemeMode(rawStored) ? rawStored : "system";
}

function applyTheme(mode: ThemeMode) {
  const resolved = mode === "system" ? getSystemTheme() : mode;
  document.documentElement.dataset.theme = resolved;
}

function subscribe(onStoreChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY || event.key === null) {
      onStoreChange();
    }
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_MODE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_MODE_EVENT, onStoreChange);
  };
}

function setMode(mode: ThemeMode) {
  localStorage.setItem(THEME_STORAGE_KEY, mode);
  window.dispatchEvent(new Event(THEME_MODE_EVENT));
}

export function ThemeToggle() {
  const mode = useSyncExternalStore(subscribe, getStoredMode, (): ThemeMode => "system");

  useEffect(() => {
    // The first hydration snapshot is "system" even if the init script read an override.
    applyTheme(getStoredMode());
    if (mode !== "system") return;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = () => applyTheme("system");
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [mode]);

  return (
    <>
      <div
        role="radiogroup"
        aria-label="Theme mode"
        className="hidden items-center rounded-md border border-line p-0.5 md:flex"
      >
        {OPTIONS.map((option) => (
          <label key={option.value} className="relative cursor-pointer" title={option.label}>
            <input
              type="radio"
              name="theme"
              value={option.value}
              checked={mode === option.value}
              onChange={() => setMode(option.value)}
              className="peer sr-only"
            />
            <span className="flex size-9 items-center justify-center rounded-sm text-muted transition-colors hover:text-foreground peer-checked:bg-accent peer-checked:text-accent-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
              {option.icon}
              <span className="sr-only">{option.label}</span>
            </span>
          </label>
        ))}
      </div>
      <label className="relative flex h-11 w-9 items-center justify-center rounded-md text-foreground focus-within:outline-2 focus-within:outline-accent md:hidden">
        {OPTIONS.find((option) => option.value === mode)?.icon}
        <select
          aria-label="Theme mode"
          value={mode}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
          onChange={(event) => {
            if (isThemeMode(event.target.value)) setMode(event.target.value);
          }}
        >
          {OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </label>
    </>
  );
}
