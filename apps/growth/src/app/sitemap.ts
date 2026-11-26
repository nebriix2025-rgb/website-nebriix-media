import type { MetadataRoute } from "next";

import { services, site } from "@/content/site";
import { articles } from "@/content/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/free-audit`, priority: 0.9 },
    { url: `${site.url}/services`, priority: 0.8 },
    { url: `${site.url}/insights`, priority: 0.8 },
    { url: `${site.url}/free-tools`, priority: 0.8 },
    { url: `${site.url}/about`, priority: 0.6 },
    { url: `${site.url}/faq`, priority: 0.7 },
    { url: `${site.url}/contact`, priority: 0.6 },
    { url: `${site.url}/privacy`, priority: 0.3 },
    { url: `${site.url}/terms`, priority: 0.3 },
    ...services.map((service) => ({
      url: `${site.url}/services/${service.slug}`,
      priority: 0.8,
    })),
    ...articles.map((a) => ({
      url: `${site.url}/insights/${a.slug}`,
      priority: 0.7,
      lastModified: new Date(a.date),
    })),
  ].map((entry) => ({
    lastModified: now,
    changeFrequency: "monthly" as const,
    ...entry,
  }));
}
