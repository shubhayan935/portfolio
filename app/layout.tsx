import type { Metadata } from "next";
import localFont from "next/font/local";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";
import Script from "next/script";
import { Analytics } from '@vercel/analytics/next';

const garnett = localFont({
  src: [
    {
      path: "../public/fonts/Garnett-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Garnett-RegularItalic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/Garnett-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Garnett-MediumItalic.ttf",
      weight: "500",
      style: "italic",
    },
  ],
  variable: "--font-garnett",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "sans-serif"],
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.shubhayan.dev"),
  title: "Shubhayan Srivastava",
  description:
    "Shubhayan Srivastava — Engineer at Ramp and CS at USC. Work across applied AI, post-training & RLVR, autonomous agents, product, and design.",
  authors: [{ name: "Shubhayan Srivastava", url: "https://www.shubhayan.dev" }],
  creator: "Shubhayan Srivastava",
  keywords: [
    "Shubhayan Srivastava",
    "AI engineer",
    "post-training",
    "reinforcement learning",
    "RLVR",
    "GRPO",
    "AI DJ",
    "autonomous agents",
    "Ramp",
    "USC",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Shubhayan Srivastava",
    description:
      "Engineer at Ramp and CS at USC. Work across applied AI, post-training & RLVR, autonomous agents, product, and design.",
    url: "https://www.shubhayan.dev",
    siteName: "Shubhayan Srivastava",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubhayan Srivastava",
    description:
      "Engineer at Ramp and CS at USC. Work across applied AI, post-training & RLVR, autonomous agents, product, and design.",
  },
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
    ],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shubhayan Srivastava",
  url: "https://www.shubhayan.dev",
  email: "mailto:shubhaya@usc.edu",
  jobTitle: "Software Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Ramp",
    url: "https://ramp.com",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Southern California",
  },
  sameAs: [
    "https://github.com/shubhayan935",
    "https://linkedin.com/in/shubhayan-srivastava",
    "https://x.com/Shubhayan935",
  ],
  knowsAbout: [
    "Post-training",
    "Reinforcement Learning with Verifiable Rewards (RLVR)",
    "GRPO",
    "LoRA Fine-Tuning",
    "Multimodal Audio Modeling",
    "Deterministic DSP Harnesses",
    "Autonomous AI Agents",
    "Applied AI Engineering",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${garnett.variable} ${instrumentSans.variable}`}>
      <Analytics />
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Script
          crossOrigin="anonymous"
          src="//unpkg.com/same-runtime/dist/index.global.js"
        />
      </head>
      <body suppressHydrationWarning className="antialiased">
        {/* SVG filter for subtle glass refraction */}
        <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: "absolute" }}>
          <filter id="glass-refraction" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={3} result="noise" />
            <feGaussianBlur in="noise" stdDeviation="1.5" result="softNoise" />
            <feDisplacementMap in="SourceGraphic" in2="softNoise" scale={5} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <ClientBody>{children}</ClientBody>
      </body>
    </html>
  );
}
