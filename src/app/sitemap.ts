import type { MetadataRoute } from "next";
import { SOUL_IDS } from "@/content/souls";

const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://the-christmas-within.pages.dev").replace(
  /\/$/,
  "",
);

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...SOUL_IDS.map((soul) => ({
      url: `${base}/result/${soul}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    { url: `${base}/privacy/`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/credits/`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
