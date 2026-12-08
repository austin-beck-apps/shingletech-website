import type { MetadataRoute } from "next";
import { BUSINESS, SERVICE_AREAS, SERVICES } from "./lib/business";
import { ROOFMAMMOTH_KEY } from "./lib/integrations";
import { listPublishedPosts } from "./lib/blog";

// Publishing a post refreshes the sitemap; the hourly refresh is a backstop.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: BUSINESS.url, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${BUSINESS.url}/services`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BUSINESS.url}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BUSINESS.url}/contact`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BUSINESS.url}/book`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    ...(ROOFMAMMOTH_KEY
      ? [{ url: `${BUSINESS.url}/instant-quote`, lastModified, changeFrequency: "monthly" as const, priority: 0.9 }]
      : []),
    { url: `${BUSINESS.url}/service-areas`, lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];

  const servicePages: MetadataRoute.Sitemap = [
    ...SERVICES.map((s) => s.slug),
    "roofing-services", // legacy general landing page kept for existing ads/links
  ].map((slug) => ({
    url: `${BUSINESS.url}/services/${slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const areaPages: MetadataRoute.Sitemap = SERVICE_AREAS.map((a) => ({
    url: `${BUSINESS.url}/service-areas/${a.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const posts = await listPublishedPosts(1000);
  const blogPages: MetadataRoute.Sitemap = [
    {
      url: `${BUSINESS.url}/blog`,
      lastModified: posts[0]?.published_at ?? lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...posts.map((p) => ({
      url: `${BUSINESS.url}/blog/${p.slug}`,
      lastModified: p.published_at ?? lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];

  return [...staticPages, ...servicePages, ...areaPages, ...blogPages];
}
