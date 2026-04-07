// app/rss.xml/route.ts
import { NextResponse } from "next/server";
import { getAllPosts } from "../lib/posts";

const SITE_URL = "https://www.3dplantengineering.com";

export async function GET() {
  const posts = getAllPosts();

  const items = posts
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${SITE_URL}/blog/${post.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/blog/${post.slug}</guid>
      <description><![CDATA[${post.excerpt}]]></description>
      <pubDate>${new Date(post.date + "T00:00:00Z").toUTCString()}</pubDate>
      <author>roysowmen@gmail.com (Soumen Roy)</author>
      <category>3D Plant Engineering</category>
    </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>3D Plant Engineering — Blog</title>
    <link>${SITE_URL}/blog</link>
    <description>Implementation notes, case studies, and tool tips on 3D plant engineering, BIM, LiDAR, and Industry 4.0.</description>
    <language>en-us</language>
    <managingEditor>roysowmen@gmail.com (Soumen Roy)</managingEditor>
    <webMaster>roysowmen@gmail.com (Soumen Roy)</webMaster>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
    <image>
      <url>${SITE_URL}/og/og-default.png</url>
      <title>3D Plant Engineering</title>
      <link>${SITE_URL}</link>
    </image>
    ${items}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
