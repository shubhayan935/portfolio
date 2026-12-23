import {
  siteConfig,
  experienceData,
  projectsData,
  writingData,
  getBioMarkdown,
  getExperienceDescriptionMarkdown,
} from "@/lib/data"

const BASE_URL = "https://www.shubhayan.dev"

export function GET() {
  const bio = getBioMarkdown()
  const lines = [
    "# agents.txt",
    "# Standard: https://agents-txt.com",
    "#",
    `# ${siteConfig.name} — Personal Portfolio`,
    `# Website: ${BASE_URL}`,
    `# Full LLM Context: ${BASE_URL}/llms-full.txt`,
    `# Contact: ${siteConfig.email}`,
    `# GitHub: ${siteConfig.socials.github}`,
    `# LinkedIn: ${siteConfig.socials.linkedin}`,
    `# X: ${siteConfig.socials.x}`,
    "",
    "# === About ===",
    ...bio.map((line) => `# ${line}`),
    "",
    "# === Post-Training & AI Research ===",
    "# Post-Training an AI DJ (18 Dec 2026):",
    "#   Full-song audio-native LoRA SFT + physics-only GRPO RLVR on thinkingmachines/Inkling-Small (Tinker) with a deterministic CDJ-3000 6-stem DSP harness, dual-band NNLS real-mix data mining (200 pro transitions), and sub-15 ms Beat Sync.",
    `#   URL: ${BASE_URL}/writing/posttraining-an-ai-dj`,
    "",
    "# === Experience ===",
    ...experienceData.flatMap((exp) => [
      `# ${exp.company} — ${exp.position} (${exp.period})`,
      `#   ${getExperienceDescriptionMarkdown(exp.description)}`,
      "#",
    ]),
    "",
    "# === Projects ===",
    ...projectsData.map(
      (proj) =>
        `# ${proj.title}${proj.badge ? ` [${proj.badge}]` : ""}: ${proj.description}\n#   URL: ${proj.url}\n#   Tech: ${proj.tags.join(", ")}`
    ),
    "",
    "# === Writing ===",
    ...writingData.flatMap((writing) => [
      `# ${writing.title} (${writing.date})`,
      `#   ${writing.description}`,
      `#   URL: ${writing.url.startsWith("/") ? `${BASE_URL}${writing.url}` : writing.url}`,
      "#",
    ]),
    "",
    "# No agent protocols are currently configured for this site.",
    "# This file is auto-generated from site data.",
    "",
  ]

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
