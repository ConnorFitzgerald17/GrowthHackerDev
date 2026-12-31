import type { Metadata } from "next";
import { Newsreader, DM_Sans, IBM_Plex_Mono } from "next/font/google";

import { Providers } from "@/app/providers";
import { JsonLd } from "@/components/json-ld";
import { Header, Footer } from "@/components/layout-shell";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { buildSiteGraph } from "@/lib/structured-data";
import { themeInitScript } from "@/lib/theme";

import "@autoblogwriter/sdk/styles.css";
import "./globals.css";

const display = Newsreader({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: "500",
});

// Defaults for routes without their own metadata, such as the 404 page. The home page
// sets its own canonical, so none is inherited here.
const defaults = buildMetadata({
  title: site.name,
  description: site.metaDescription,
  path: "/",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.SITE_URL?.startsWith("http")
      ? process.env.SITE_URL
      : `https://${process.env.SITE_URL ?? "growthhackerdev.com"}`
  ),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: defaults.description,
  alternates: { types: defaults.alternates?.types },
  icons: {
    icon: [{ url: "/logo2.png", type: "image/png" }],
    shortcut: [{ url: "/logo2.png", type: "image/png" }],
    apple: [{ url: "/logo2.png", type: "image/png" }],
  },
  openGraph: { ...defaults.openGraph, url: undefined },
  twitter: defaults.twitter,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "Ysys-HLoUNdahZFNBN7X5TalKL6X7wd9SHuZk3KVijA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={site.language}
      data-theme="light"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} flex min-h-screen flex-col bg-background text-foreground`}
      >
        <Providers>
          <Header />
          <div id="content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </div>
          <Footer />
        </Providers>
        <JsonLd data={buildSiteGraph()} />
      </body>
    </html>
  );
}
