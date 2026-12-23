import type { MetadataRoute } from "next"
import { writingData } from "@/lib/data"

const BASE_URL = "https://www.shubhayan.dev"

function parsePostDate(dateStr: string): Date | undefined {
  const parsed = new Date(`${dateStr} UTC`)
  return Number.isNaN(parsed.getTime()) ? undefined : parsed
}

export default function sitemap(): MetadataRoute.Sitemap {
  const writingEntries: MetadataRoute.Sitemap = writingData
    .filter((item) => item.url.startsWith("/"))
    .map((item) => ({
      url: `${BASE_URL}${item.url}`,
      lastModified: parsePostDate(item.date),
      priority: 0.9,
    }))

  const latestPostDate = writingData
    .map((item) => parsePostDate(item.date))
    .filter((d): d is Date => d !== undefined)
    .sort((a, b) => b.getTime() - a.getTime())[0]

  return [
    {
      url: BASE_URL,
      lastModified: latestPostDate,
      priority: 1,
    },
    ...writingEntries,
  ]
}
