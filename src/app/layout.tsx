// file: src/app/layout.tsx
// NEHA ARORA — THE ATELIER · root layout: fonts, metadata, global chrome.
// Fonts: Cormorant Garamond (display serif) + Jost (body sans), both variable,
// self-hosted at build time by next/font — no Google request at runtime.

import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  style: ["normal", "italic"],
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "NEHA ARORA — The Atelier · Bespoke Couture",
    template: "%s · NEHA ARORA — The Atelier",
  },
  description: site.description,
  keywords: [
    "bespoke couture",
    "bridal couture",
    "personal styling",
    "couture atelier",
    "private appointment",
    "NEHA ARORA",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    title: "NEHA ARORA — The Atelier",
    description: site.description,
    url: site.url,
    siteName: "NEHA ARORA — The Atelier",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "NEHA ARORA — The Atelier, bespoke couture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NEHA ARORA — The Atelier",
    description: site.description,
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${cormorant.variable} ${jost.variable} h-full`}
    >
      <body className="min-h-full bg-ivory font-sans text-charcoal antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:bg-charcoal focus:px-4 focus:py-2 focus:text-ivory"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}