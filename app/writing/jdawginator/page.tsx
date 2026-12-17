import type { Metadata } from "next"
import JdawginatorPage from "@/components/jdawginator/JdawginatorPage"

export const metadata: Metadata = {
  title: "Post-Training an AI DJ · Shubhayan Srivastava",
  description: "Post-training an audio-native model to DJ with RL, a deterministic CDJ harness, and a verifiable DSP critic.",
}

export default function Page() {
  return <JdawginatorPage />
}
