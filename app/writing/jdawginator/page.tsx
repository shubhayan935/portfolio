import type { Metadata } from "next"
import JdawginatorPage from "@/components/jdawginator/JdawginatorPage"

export const metadata: Metadata = {
  title: "Post-Training an AI DJ · Shubhayan Srivastava",
  description: "Post-training an audio-native Inkling model to DJ with RL and a CDJ harness.",
}

export default function Page() {
  return <JdawginatorPage />
}
