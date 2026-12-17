import type { Metadata } from "next"
import JdawginatorPage from "@/components/jdawginator/JdawginatorPage"

export const metadata: Metadata = {
  title: "Post-Training an AI DJ · Shubhayan Srivastava",
  description: "Post-training an audio-native Inkling model to DJ with RL and a CDJ harness.",
  openGraph: {
    title: "Shubhayan's AI DJ · Post-Training an AI DJ",
    description: "Post-training an audio-native Inkling model to DJ with RL and a CDJ harness.",
    url: "https://www.shubhayan.dev/writing/posttraining-an-ai-dj",
    siteName: "Shubhayan Srivastava",
    type: "article",
    publishedTime: "2026-12-18",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubhayan's AI DJ · Post-Training an AI DJ",
    description: "Post-training an audio-native Inkling model to DJ with RL and a CDJ harness.",
    images: ["/twitter-image"],
  },
}

export default function Page() {
  return <JdawginatorPage />
}
