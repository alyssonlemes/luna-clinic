import { env } from "./env";
import { readingMinutes } from "./html";
import type { PostRow } from "./posts";

const absolute = (value: string) => (value.startsWith("/media/") ? env.painelUrl + value : value);

/** Troca caminhos /media/... por endereços completos em qualquer nível do objeto. */
export function withAbsoluteMedia<T>(value: T): T {
  if (typeof value === "string") return absolute(value) as T;
  if (Array.isArray(value)) return value.map(withAbsoluteMedia) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, withAbsoluteMedia(item)])
    ) as T;
  }
  return value;
}

export function publicSummary(post: PostRow) {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    coverUrl: post.cover_url && absolute(post.cover_url),
    coverAlt: post.cover_alt,
    category: post.category,
    author: post.author_name,
    publishedAt: post.published_at,
    updatedAt: post.updated_at,
    readingMinutes: readingMinutes(post.html),
  };
}

export function publicPost(post: PostRow) {
  return {
    ...publicSummary(post),
    html: post.html.replaceAll('src="/media/', `src="${env.painelUrl}/media/`),
  };
}
