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
  const sections = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description} Engineer and AI researcher working across post-training (LoRA SFT, GRPO/RLVR), multimodal audio modeling, and autonomous agents.`,
    "",
    "## About",
    ...bio.map((line) => `\n${line}`),
    "",
    "## Contact",
    `- Website: ${BASE_URL}`,
    `- Email: ${siteConfig.email}`,
    `- GitHub: ${siteConfig.socials.github}`,
    `- LinkedIn: ${siteConfig.socials.linkedin}`,
    `- X: ${siteConfig.socials.x}`,
    "",
    "## Post-Training & AI Research",
    `- [Post-Training an AI DJ](${BASE_URL}/writing/posttraining-an-ai-dj): (18 Dec 2026) Full-song audio-native post-training of thinkingmachines/Inkling-Small on Tinker (Stage A LoRA SFT on 200 dual-band NNLS mined human DJ transitions + Stage B physics-only GRPO RLVR over a deterministic CDJ-3000 6-stem DSP harness with sub-15 ms kick phase-locking Beat Sync and audited reward-hack fixes).`,
    `- [Full Research & Portfolio Context](${BASE_URL}/llms-full.txt): Complete biography, projects, and detailed technical summary of Post-Training an AI DJ.`,
    "",
    "## Experience",
    ...experienceData.map(
      (exp) =>
        `\n### ${exp.company} — ${exp.position} (${exp.period})\n${getExperienceDescriptionMarkdown(exp.description)}`
    ),
    "",
    "## Projects",
    ...projectsData.map(
      (proj) =>
        `\n### ${proj.title}${proj.badge ? ` [${proj.badge}]` : ""}\n${proj.description}\nURL: ${proj.url}\nTech: ${proj.tags.join(", ")}`
    ),
    "",
    "## Writing",
    ...writingData.map(
      (writing) =>
        `\n### [${writing.title}](${writing.url.startsWith("/") ? `${BASE_URL}${writing.url}` : writing.url}) (${writing.date})\n${writing.description}`
    ),
    "",
  ]

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
