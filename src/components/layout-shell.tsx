import Image from "next/image";
import Link from "next/link";

import { AutoBlogWriterAttributionLink } from "@/components/autoblogwriter-attribution-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { topics } from "@/content/topics";
import { AUTOBLOGWRITER_REFERRAL_URL } from "@/lib/constants";
import { site } from "@/lib/site";

function Wordmark() {
  return (
    <Link href="/" className="inline-flex min-h-11 items-center gap-1.5 text-lg font-bold tracking-[-0.045em] sm:text-xl">
      <Image src="/logo2.png" alt="" width={40} height={40} className="size-9 sm:size-10" />
      GrowthHackerDev
    </Link>
  );
}

const navLink = "inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:text-accent hover:underline";

const primaryLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/blog#topics", label: "Topics" },
  { href: "/newsletter", label: "Newsletter" },
  { href: "/about", label: "About" },
];

const footerLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/glossary", label: "Glossary" },
  { href: "/newsletter", label: "Newsletter" },
  { href: "/about", label: "About" },
];

export function Header() {
  return (
    <header className="border-b border-line">
      <a href="#content" className="ghd-button absolute top-3 left-4 z-50 -translate-y-[200%] focus:translate-y-0">
        Skip to content
      </a>
      <div className="ghd-shell flex flex-wrap items-center justify-between gap-x-4 pt-2 [reading-flow:flex-visual] sm:min-h-20 sm:pb-2">
        <Wordmark />
        <nav aria-label="Primary" className="order-last flex w-full flex-wrap items-center justify-between gap-x-3 text-sm sm:order-none sm:ml-auto sm:w-auto sm:gap-x-5 md:gap-x-6">
          {primaryLinks.map(({ href, label }) => (
            <Link key={href} href={href} className={navLink}>{label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link href="/newsletter" className="ghd-button hidden lg:inline-flex">
            Join the waitlist
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M3 13 13 3M3 3h10v10" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-surface-alt">
      <div className="ghd-shell grid grid-cols-[1.35fr_1fr] gap-x-5 gap-y-7 py-8 sm:grid-cols-2 sm:gap-8 sm:py-10 lg:grid-cols-[1.6fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <Wordmark />
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
            Growth engineering playbooks for developers and technical founders.
          </p>
          <p className="mt-2 text-sm text-muted">© {new Date().getFullYear()} GrowthHackerDev</p>
          <p className="mt-2 text-sm text-muted">
            Designed by{" "}
            <a
              href={site.designCredit.url}
              target="_blank"
              rel="noopener"
              className="ghd-inline-link font-semibold"
            >
              {site.designCredit.name}
            </a>
          </p>
        </div>
        <nav aria-label="Topics" className="text-sm">
          <p className="ghd-eyebrow">Topics</p>
          <ul className="mt-2">
            {topics.map((topic) => (
              <li key={topic.slug}>
                <Link href={`/topics/${topic.slug}`} className={navLink}>{topic.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer" className="text-sm">
          <p className="ghd-eyebrow">Site</p>
          <ul className="mt-2">
            {footerLinks.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={navLink}>{label}</Link>
              </li>
            ))}
            <li>
              <a href="/rss.xml" className={navLink}>RSS</a>
            </li>
            <li>
              <AutoBlogWriterAttributionLink href={AUTOBLOGWRITER_REFERRAL_URL} className="ghd-link" />
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
