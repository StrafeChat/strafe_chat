import type { MetadataRoute } from "next";
import { POSTS, postPath } from "@/app/blog/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://strafe.chat";
  const now = new Date().toISOString();
  return [
    { url: base + "/", lastModified: now, changeFrequency: "weekly", priority: 1 },
    {
      url: base + "/download/",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: base + "/compare/",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: base + "/blog/",
      lastModified: POSTS[0].date,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...POSTS.map((post) => ({ url: base + postPath(post), lastModified: post.date, priority: 0.6 })),
    {
      url: base + "/privacy/",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: base + "/terms/",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: base + "/acceptable-use/",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];
}
