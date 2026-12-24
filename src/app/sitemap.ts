import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/cms";
import { siteUrl } from "@/lib/site";

// Gerado a cada acesso; a leitura do painel é que fica em cache (lib/cms.ts).
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();

  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    ...(posts.length > 0
      ? [
          {
            url: `${siteUrl}/blog`,
            lastModified: posts[0].publishedAt,
            changeFrequency: "weekly" as const,
            priority: 0.8,
          },
        ]
      : []),
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
