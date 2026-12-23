import {
  siteConfig,
  experienceData,
  projectsData,
  writingData,
  getBioMarkdown,
  getExperienceDescriptionMarkdown,
} from "@/lib/data"

const BASE_URL = "https://www.shubhayan.dev"

const AI_DJ_RESEARCH_SUMMARY = `## Featured Technical Research: Post-Training an AI DJ

- URL: ${BASE_URL}/writing/posttraining-an-ai-dj
- Author: Shubhayan Srivastava
- Published: 18 Dec 2026
- Topics: Post-training, Reinforcement Learning with Verifiable Rewards (RLVR), GRPO, LoRA SFT, Multimodal Audio Modeling, Deterministic DSP Harnesses, Reward Design, Audio Engineering

### Core Thesis & Architecture
- Separates deterministic CDJ-3000 DSP execution (WSOLA time-stretching, sub-160 Hz kick phase-locking Beat Sync, htdemucs 4-stem + 3-band drum separation, loudness matching) from learned human DJ taste.
- Feeds full-song audio natively into \`thinkingmachines/Inkling-Small\` (262k context window at ~20 tokens/s, ~50 ms/token; 5 full songs fit in ~18-32k tokens) with only objective Rekordbox metadata (BPM, Camelot key, duration, beat count) and zero MIR section heuristics.
- Proves a 50 ms/token physics limit: because humans hear kick flamming at 15-20 ms, phase-locking belongs in deterministic hardware (model-controlled \`beat_sync\` toggle), dropping kick drift on 5/5 true house transitions from 90-183 ms down to 0.0-5.8 ms.

### Real-Mix Data Mining & Two-Stage Post-Training (Tinker LoRA)
- Mined 200 verified human transitions across 36 professional line-in DJ sets and 465 studio tracks using 48-d log-mel/delta-mel fingerprinting, chained FFT alignment (MAD-PSR >= 4.8), and dual-band NNLS spectral boundary regression (full-band 60-8000 Hz for cues/overlap, low-band 35-200 Hz for bass-swap fraction), with zero-leakage splits (186 train, 13 pro val, 7 friend live eval).
- Stage A (Real-DJ SFT): LoRA rank 32 on Tinker (\`lr=1e-4\` cosine, assistant-only CE on 7-key transition JSON). Zero-shot base model collapsed to a single canonical move with 33.8-36.5 s cue-out MAE; Stage A SFT reduced training CE from 0.6557 to 0.2998 in 20 steps (vs. 0.6792 epoch-0 val CE) and introduced 2-song/3-song context modes cutting per-epoch training cost 2-3x.
- Stage B (Physics-Only GRPO / RLVR): Importance-sampling GRPO (LoRA rank 32, group size G=4, 16 rollouts/step) over an expanded beat-indexed \`RenderSpec\` CDJ toolset scored by a deterministic audio QA verifier (beat drift, vocal/bass/drum clash, clipping, LUFS/RMS continuity). Audited and documented two reward-hacking failure modes before launch: unconditional \`beat_sync=false\` off-beat exemption (fixed via sub-160 Hz kick-flux gating) and penalty-only conservatism collapse (mitigated via curated tool-demo SFT warmup).`

export function GET() {
  const bio = getBioMarkdown()
  const sections = [
    `# ${siteConfig.name} — Full Context (llms-full.txt)`,
    "",
    `> ${siteConfig.description} Engineer and AI researcher focused on post-training, RLVR/GRPO, multimodal audio modeling, and autonomous software agents.`,
    "",
    "## About",
    ...bio.map((line) => `\n${line}`),
    "",
    "## Research & Technical Focus",
    "- Post-training & RL: LoRA SFT, GRPO / RLVR, deterministic reward verifiers, reward-hacking audits, multimodal full-song audio modeling (Tinker, Inkling-Small).",
    "- Autonomous Agents & Systems: Self-healing software factories (Ramp), parallel computer-use agents in containerized macOS/X11 environments (Nightshift), isolated MicroVM coding agents (Relay).",
    "",
    "## Contact & Profiles",
    `- Website: ${BASE_URL}`,
    `- Email: ${siteConfig.email}`,
    `- GitHub: ${siteConfig.socials.github}`,
    `- LinkedIn: ${siteConfig.socials.linkedin}`,
    `- X: ${siteConfig.socials.x}`,
    "",
    AI_DJ_RESEARCH_SUMMARY,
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
