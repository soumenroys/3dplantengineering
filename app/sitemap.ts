// app/sitemap.ts
import type { MetadataRoute } from "next";
import { getAllPosts } from "@/app/lib/posts";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.3dplantengineering.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const posts = getAllPosts();

  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    { url: `${siteUrl}/`,     lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${siteUrl}/blog`, lastModified: now, changeFrequency: "weekly",  priority: 0.9 },
    ...blogEntries,
  ];
}
