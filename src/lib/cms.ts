import { defaultContent, type SectionKey, type SiteContent } from "@/content/site-content";

/**
 * Leitura do painel (pasta `painel/`, hospedado na VPS).
 *
 * - Sem PAINEL_URL: a landing usa os textos padrão e o blog fica oculto.
 * - Painel fora do ar durante o build: idem, e a próxima revalidação corrige.
 * - Painel fora do ar em produção: o erro é propagado de propósito, porque assim
 *   o Next continua servindo a última versão boa da página em cache.
 */

export const CMS_TAG = "cms";

const painelUrl = process.env.PAINEL_URL?.replace(/\/$/, "");
const isBuild = process.env.NEXT_PHASE === "phase-production-build";

export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  coverUrl: string | null;
  coverAlt: string;
  category: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
};

export type Post = PostSummary & { html: string };

async function read<T>(path: string): Promise<T | null> {
  if (!painelUrl) return null;

  try {
    const response = await fetch(`${painelUrl}/api/public${path}`, {
      next: { revalidate: 300, tags: [CMS_TAG] },
      signal: AbortSignal.timeout(8000),
    });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Painel respondeu ${response.status} em ${path}`);
    return (await response.json()) as T;
  } catch (error) {
    if (isBuild) {
      console.warn(`[cms] Painel indisponível no build (${path}); usando o conteúdo padrão.`);
      return null;
    }
    throw error;
  }
}

export async function getSiteContent(): Promise<SiteContent> {
  const saved = await read<Partial<SiteContent>>("/content");
  if (!saved) return defaultContent;

  const keys = Object.keys(defaultContent) as SectionKey[];
  return Object.fromEntries(
    keys.map((key) => [key, { ...defaultContent[key], ...saved[key] }])
  ) as SiteContent;
}

export async function getPosts(): Promise<PostSummary[]> {
  const data = await read<{ posts: PostSummary[] }>("/posts");
  return data?.posts ?? [];
}

export async function getPost(slug: string): Promise<Post | null> {
  return read<Post>(`/posts/${encodeURIComponent(slug)}`);
}
