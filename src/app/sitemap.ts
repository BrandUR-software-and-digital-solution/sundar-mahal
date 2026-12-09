import type { MetadataRoute } from "next";
import { venues } from "@/lib/venues";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  type Entry = {
    url: string;
    priority: number;
    changeFrequency: "monthly" | "yearly" | "weekly";
  };

  const staticRoutes: MetadataRoute.Sitemap = (
    [
      { url: `${site.url}/`, priority: 1, changeFrequency: "monthly" },
      { url: `${site.url}/halls`, priority: 0.9, changeFrequency: "monthly" },
      { url: `${site.url}/services`, priority: 0.8, changeFrequency: "monthly" },
      { url: `${site.url}/compare`, priority: 0.8, changeFrequency: "monthly" },
      { url: `${site.url}/gallery`, priority: 0.7, changeFrequency: "monthly" },
      { url: `${site.url}/availability`, priority: 0.8, changeFrequency: "weekly" },
      { url: `${site.url}/events`, priority: 0.7, changeFrequency: "yearly" },
      { url: `${site.url}/amenities`, priority: 0.6, changeFrequency: "yearly" },
      { url: `${site.url}/about`, priority: 0.5, changeFrequency: "yearly" },
      { url: `${site.url}/contact`, priority: 0.8, changeFrequency: "yearly" },
      { url: `${site.url}/faq`, priority: 0.6, changeFrequency: "yearly" },
      { url: `${site.url}/enquire`, priority: 0.9, changeFrequency: "yearly" },
      { url: `${site.url}/privacy`, priority: 0.3, changeFrequency: "yearly" },
    ] satisfies Entry[]
  ).map((r) => ({ ...r, lastModified: now }));

  const hallRoutes: MetadataRoute.Sitemap = venues.map((v) => ({
    url: `${site.url}/halls/${v.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [...staticRoutes, ...hallRoutes];
}
