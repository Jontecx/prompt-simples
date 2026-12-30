import type { MetadataRoute } from "next";
import { getAllPosts, getPostsByTopic } from "@/lib/posts";
import { SITE_CONFIG, TOPICS } from "@/lib/site-config";

const FALLBACK_DATE = new Date("2026-12-30");

function parseSafeDate(value?: string): Date {
  if (!value) return FALLBACK_DATE;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? FALLBACK_DATE : parsed;
}

function getLatestDate(dates: Date[]): Date {
  if (dates.length === 0) return FALLBACK_DATE;
  return dates.reduce((latest, current) =>
    current.getTime() > latest.getTime() ? current : latest
  );
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const baseUrl = SITE_CONFIG.url;

  const latestPostDate = getLatestDate(
    posts.map((post) => parseSafeDate(post.updatedAt || post.date))
  );

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: latestPostDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: latestPostDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/sobre`,
      lastModified: new Date("2026-12-28"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contato`,
      lastModified: new Date("2026-11-25"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacidade`,
      lastModified: new Date("2026-11-25"),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/termos`,
      lastModified: new Date("2026-11-25"),
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const topicRoutes: MetadataRoute.Sitemap = TOPICS.flatMap((topic) => {
    const topicPosts = getPostsByTopic(topic.slug);
    if (topicPosts.length === 0) return [];
    const lastModified = getLatestDate(
      topicPosts.map((post) => parseSafeDate(post.updatedAt || post.date))
    );
    return [
      {
        url: `${baseUrl}/tema/${topic.slug}`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      },
    ];
  });

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: parseSafeDate(post.updatedAt || post.date),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [...staticRoutes, ...topicRoutes, ...postRoutes];
}
