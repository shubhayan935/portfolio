export type BioSegment = string | { text: string; href: string; iconOnly?: boolean }
export type ExperienceDescription = string | BioSegment[]

function getSegmentsText(
  segments: BioSegment[],
  linkFormatter: (text: string, href: string) => string
): string {
  return segments
    .map((segment) =>
      typeof segment === "string" ? segment : linkFormatter(segment.text, segment.href)
    )
    .join("")
}

export function getExperienceDescriptionPlainText(
  description: ExperienceDescription
): string {
  return typeof description === "string"
    ? description
    : getSegmentsText(description, (text) => text)
}

export function getExperienceDescriptionMarkdown(
  description: ExperienceDescription
): string {
  return typeof description === "string"
    ? description
    : getSegmentsText(description, (text, href) => `[${text}](${href})`)
}

export const siteConfig = {
  name: "Shubhayan Srivastava",
  title: "Shubhayan Srivastava",
  description: "Shubhayan Srivastava's personal website",
  email: "shubhaya@usc.edu",
  socials: {
    github: "https://github.com/shubhayan935",
    linkedin: "https://linkedin.com/in/shubhayan935",
    x: "https://x.com/Shubhayan935",
  },
  bio: [
    [
      "Hi, I'm Shubhayan, ",
      { text: "studying CS at USC", href: "https://www.cs.usc.edu/" },
      ", where I spend most of my time in product, engineering and design. Currently I work at ",
      { text: "Ramp", href: "https://www.ramp.com/" },
      ", across Applied AI, Integrations and Procurement.",
    ],
    [
      "Things I've built have been used by 5M+ people. I was one of 2 engineers building AI Qual at ",
      { text: "Pogo", href: "https://www.joinpogo.com/" },
      ", serving customers like Uber and Point72. In high school, I built air pollution analytics for the Indian government, now used by policymakers across 16 cities.",
    ],
    [
      "I led recruitment at ",
      { text: "USC's premier startup accelerator", href: "https://www.troylabs.vc/" },
      " and ran ",
      { text: "USC's flagship incubator", href: "https://uscsep.com/" },
      ", helping launch 14 companies out of USC's startup ecosystem.",
    ],
  ] as BioSegment[][],
}

export function getBioPlainText(): string[] {
  return siteConfig.bio.map((paragraph) => getSegmentsText(paragraph, (text) => text))
}

export function getBioMarkdown(): string[] {
  return siteConfig.bio.map((paragraph) =>
    getSegmentsText(paragraph, (text, href) => `[${text}](${href})`)
  )
}

export const experienceData = [
  {
    id: "ramp",
    company: "Ramp",
    position: "Software Engineer",
    period: "May 2026 - Present",
    logo: "/ramp_icon.png",
    description:
      "Agentic Procurement for 70,000+ businesses, serving $100B in transaction volume.",
  },
  {
    id: "8vc",
    company: "8VC",
    position: "Engineering Fellow",
    period: "Summer 2026",
    logo: "/8vc_icon.webp",
    description: [
      "Met some cool people ",
      {
        text: "8VC Spotlight",
        href: "https://8vc.com/fellows/shubhayan-srivastava",
        iconOnly: true,
      },
      "!",
    ] as BioSegment[],
  },
  {
    id: "pogo",
    company: "Pogo",
    position: "Software Engineer",
    period: "May 2025 - May 2026",
    logo: "/pogo_icon.jpeg",
    description:
      "Series B. Building the AI product suite across the B2B and B2C applications, serving 3M+ users. At the intersection of allowing people to earn from their data through our consumer app and providing businesses with the ability to answer any business question instantly through this data pipeline.",
  },
  {
    id: "glance",
    company: "Glance",
    position: "Founding Engineer",
    period: "2025",
    logo: "/glance_icon.webp",
    description:
      "Glance is an automated documentation platform that captures workflows, meetings, and decisions in real-time to keep teams effortlessly aligned. Built product features including core context engine, Live-RAG pipeline and AWS S3 integration",
  },
  {
    id: "recei",
    company: "Recei",
    position: "Software Engineer Intern",
    period: "Oct 2024 - Dec 2024",
    logo: "/recei_icon.jpeg",
    description:
      "First engineering hire. Revolutionizing customer retention and relationships through dynamic digital receipts. Built a scalable business dashboard with AI-driven analytics and receipt customizations. Optimized APIs for receipt customization in Nest.js, reducing operational costs by 70% annually and contributing to a $150,000 increase in projected revenue through improved customer retention.",
  },
  {
    id: "thoughtminds",
    company: "ThoughtMinds",
    position: "Software Engineer Intern",
    period: "May 2024 - Aug 2024",
    logo: "/thoughtminds_icon.png",
    description:
      "Developed AI-powered debugging agents for the company's AI copilot product, revolutionizing bug detection workflows with automated root-cause analysis and improving development efficiency.",
  },
  {
    id: "usc-isi",
    company: "USC Information Sciences Institute",
    position: "Undergraduate Research Assistant",
    period: "Jan 2024 - May 2024",
    logo: "/usc_isi_icon.jpg",
    description:
      "Predicting stock prices from social media posts. Built and fine-tuned NLP models using VADER and BERT & restructured algorithm using AutoTriggER to improve sentiment analysis & entity recognition accuracy by 27%.",
  },
  {
    id: "formula-e",
    company: "USC FormulaE Team",
    position: "EV Data Analytics Center Lead",
    period: "Sep 2023 - Jan 2024",
    logo: "/usc_formulaE_icon.jpeg",
    description:
      "Led data analytics initiatives for USC's Formula E racing team, developing performance tracking systems and analyzing vehicle telemetry data to optimize electric vehicle performance.",
  },
  {
    id: "thoughtworks",
    company: "ThoughtWorks",
    position: "Data Science Intern",
    period: "Dec 2021 - Mar 2022",
    logo: "/thoughtworks_icon.jpg",
    description:
      "Worked on the AI4Bharat initiative's Speech-to-Text project for over 47 Indian languages. Built a benchmarking dataset for ASR models from the ground up. Collected multilingual speech data by web-scraping open-source audio-visual content. Preprocessed and filtered data using SNR metrics and audio chunking. Developed and tested ASR models, leveraging Python packages like subprocess, IPython, numpy, and audio-processing libraries like wave, audioop, soundfile, and webrtcvad.",
  },
]

export const projectsData = [
  {
    id: "relay",
    title: "Relay",
    url: "https://github.com/nac5504/Relay",
    imageUrl: "/relay.png",
    badge: "Conductor for Computer Use",
    badgeColor: "bg-yellow-500 text-black",
    description:
      "Run and manage parallel computer use agents locally within containerized sub-environments, view workstream recordings, and hop in to take over the desktop for true human-agent collaboration.",
    tags: ["SwiftUI / macOS", "Computer Use", "noVNC", "X11 / Xvfb Buffer"],
  },
  {
    id: "cortex",
    title: "Cortex",
    url: "https://devpost.com/software/claude-cortex",
    imageUrl: "/cortex.png",
    badge: "Anthropic Hackathon Winner",
    badgeColor: "bg-yellow-500 text-black",
    description:
      "A secure multi-agent reasoning and action engine. Cortex launches multiple task-based agents in parallel dynamically generated by a master planning agent.",
    tags: ["Claude + AWS Bedrock", "Nextjs", "FastAPI", "Pydantic"],
  },
  {
    id: "intervene",
    title: "Intervene",
    url: "https://intervene-smoky.vercel.app",
    imageUrl: "/intervene.png",
    badge: "8VC Hackathon Winner",
    badgeColor: "bg-yellow-500 text-black",
    description:
      "OS level AI agent that takes over and completes tasks for you. Tell Intervene what to do, and it will do it for you, autonomously in the background.",
    tags: ["Langchain", "Swift for MacOS", "FastAPI", "Llama + Llava"],
  },
  {
    id: "nightshift",
    title: "NightShift",
    url: "https://www.youtube.com/watch?v=CyjmEA6L1G0",
    imageUrl: "/nightshift.png",
    badge: "YC Hackathon",
    badgeColor: "bg-yellow-500 text-black",
    description:
      "Autonomous background coding agent that makes full-stack software changes in isolated sandboxes, built using Modal and Opencode. Give Nightshift a task, and it will execute/test the code, verify the UI, and draft a pull request for you in the background.",
    tags: ["Modal MicroVMs", "Opencode SDK", "Cloudflare DO", "Playwright"],
  },
  {
    id: "ideavine",
    title: "IdeaVine",
    url: "https://useideavine.com",
    imageUrl: "/ideavine.png",
    badge: "1000+ Active Users",
    badgeColor: "bg-yellow-500 text-black",
    description:
      "Multi-modal mindmapping tool designed to help you think freely. Let AI think with you, not for you.",
    tags: ["MongoDB", "Nextjs", "Whisper", "Socket.io", "OpenAI", "Redis"],
  },
  {
    id: "hera",
    title: "Hera",
    url: "https://heradashboard.vercel.app",
    imageUrl: "/hera.png",
    badge: "Used by the Indian Government",
    badgeColor: "bg-yellow-500 text-black",
    description:
      "Air Pollution analytics tool that provides the best solution to the air pollution at the neighborhood level to policymakers.",
    tags: ["PostgreSQL", "Python", "React", "Kriging", "Data Augmentation"],
  },
  {
    id: "tone",
    title: "Tone",
    url: "https://tone.computer",
    imageUrl: "/tone.png",
    badge: "384K+ Views on X",
    badgeColor: "bg-yellow-500 text-black",
    description:
      "Wear your wisdom. Tone captures your lived experiences, your conversations, your ideas, your to-dos, automatically.",
    tags: ["SwiftUI", "Xcode", "Pinecone", "Supabase", "Structured Memory"],
  },
  {
    id: "ailytics",
    title: "AIlytics",
    url: "https://github.com/shubhayan935/AIlytics",
    imageUrl: "/ailytics.png",
    badge: "Enterprise Pilot Users",
    badgeColor: null,
    description:
      "AI data scientist that connects directly to your databases and derives insights and visualizations through simple natural language prompts.",
    tags: [
      "Apache Spark",
      "Neo4j",
      "Langchain",
      "Reinforcement Learning",
      "Docker",
    ],
  },
]

export const writingData = [
  {
    id: 0,
    title: "Post-Training an AI DJ",
    description: "Post-training an audio-native Inkling model to DJ with RL and a CDJ harness",
    date: "18 Dec 2026",
    url: "/writing/posttraining-an-ai-dj"
  },
  {
    id: 1,
    title: "Integrations That Write Themselves",
    description: "Technical blog on some of my work at Ramp",
    date: "14 Aug 2026",
    url: "https://engineering.ramp.com/post/integrations-that-write-themselves"
  },
]
