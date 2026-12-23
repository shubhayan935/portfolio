import type { MetadataRoute } from "next"

const BASE_URL = "https://www.shubhayan.dev"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      lastModified: new Date("2026-12-18"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/writing/posttraining-an-ai-dj`,
      lastModified: new Date("2026-12-18"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ]
}
