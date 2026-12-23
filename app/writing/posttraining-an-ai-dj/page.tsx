import type { Metadata } from "next"
import JdawginatorPage from "@/components/jdawginator/JdawginatorPage"

export const metadata: Metadata = {
  title: "Post-Training an AI DJ · Shubhayan Srivastava",
  description: "Post-training an audio-native Inkling model to DJ with RL and a CDJ harness.",
  authors: [{ name: "Shubhayan Srivastava", url: "https://www.shubhayan.dev" }],
  keywords: [
    "Post-training",
    "AI DJ",
    "RLVR",
    "GRPO",
    "LoRA SFT",
    "Inkling-Small",
    "Tinker",
    "CDJ-3000 DSP harness",
    "multimodal audio modeling",
    "Shubhayan Srivastava",
  ],
  alternates: {
    canonical: "/writing/posttraining-an-ai-dj",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Shubhayan's AI DJ · Post-Training an AI DJ",
    description: "Post-training an audio-native Inkling model to DJ with RL and a CDJ harness.",
    url: "https://www.shubhayan.dev/writing/posttraining-an-ai-dj",
    siteName: "Shubhayan Srivastava",
    type: "article",
    publishedTime: "2026-12-18",
    authors: ["Shubhayan Srivastava"],
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubhayan's AI DJ · Post-Training an AI DJ",
    description: "Post-training an audio-native Inkling model to DJ with RL and a CDJ harness.",
    images: ["/twitter-image"],
  },
}

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "Post-Training an AI DJ",
  alternativeHeadline: "Shubhayan's AI DJ",
  description:
    "Post-training an audio-native Inkling model to DJ with two-stage LoRA SFT and physics-only GRPO RLVR against a deterministic CDJ-3000 DSP harness.",
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  url: "https://www.shubhayan.dev/writing/posttraining-an-ai-dj",
  mainEntityOfPage: "https://www.shubhayan.dev/writing/posttraining-an-ai-dj",
  image: "https://www.shubhayan.dev/opengraph-image",
  author: {
    "@type": "Person",
    name: "Shubhayan Srivastava",
    url: "https://www.shubhayan.dev",
  },
  publisher: {
    "@type": "Person",
    name: "Shubhayan Srivastava",
    url: "https://www.shubhayan.dev",
  },
  keywords: [
    "post-training",
    "reinforcement learning",
    "RLVR",
    "GRPO",
    "LoRA SFT",
    "multimodal audio modeling",
    "deterministic DSP harness",
    "reward design",
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <JdawginatorPage />
    </>
  )
}
