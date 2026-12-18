import type { MetadataRoute } from "next";
import { destinations, packages } from "@/lib/data";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/tour-packages"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/taxi-service"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/destinations"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/about"), changeFrequency: "yearly", priority: 0.5 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.6 },
  ];
  return [
    ...pages,
    ...packages.map((p) => ({
      url: absoluteUrl(`/tour-packages/${p.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...destinations.map((d) => ({
      url: absoluteUrl(`/destinations/${d.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
