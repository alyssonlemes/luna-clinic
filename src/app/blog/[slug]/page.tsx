import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import BlogShell from "@/components/blog/BlogShell";
import PostCard from "@/components/blog/PostCard";
import { getPost, getPosts, getSiteContent } from "@/lib/cms";
import { formatDate, jsonLd, siteUrl, whatsappLink } from "@/lib/site";
import "@/content/post-body.css";

export const revalidate = 300;

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  return (await getPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return { title: "Artigo não encontrado", robots: { index: false } };

  const url = `/blog/${post.slug}`;
  const images = post.coverUrl ? [{ url: post.coverUrl, alt: post.coverAlt }] : undefined;

  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author }],
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: "article",
      locale: "pt_BR",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images },
  };
}

export default async function PostPage({ params }: Props) {
  const [content, post, posts] = await Promise.all([
    getSiteContent(),
    getPost(params.slug),
    getPosts(),
  ]);
  if (!post) notFound();

  const { geral } = content;
  const others = posts.filter((item) => item.slug !== post.slug);
  const related = [
    ...others.filter((item) => post.category && item.category === post.category),
    ...others.filter((item) => !post.category || item.category !== post.category),
  ].slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.coverUrl ?? undefined,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { "@type": "Person", name: post.author },
    publisher: { "@id": `${siteUrl}/#organization` },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
    inLanguage: "pt-BR",
  };

  return (
    <BlogShell geral={geral}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(articleJsonLd) }}
      />

      <article className="max-w-3xl mx-auto px-6">
        <Link
          href="/blog"
          className="inline-flex min-h-11 items-center gap-2 text-[#315888] text-sm font-medium mb-5 hover:text-[#0A2B53] transition-colors"
        >
          <ArrowLeft size={16} />
          Todos os artigos
        </Link>

        <header className="mb-8">
          {post.category && (
            <span className="inline-block bg-[#E8EEF5] text-[#315888] text-xs px-3 py-1 rounded-full font-medium mb-4">
              {post.category}
            </span>
          )}
          <h1 className="font-display text-3xl md:text-5xl text-luna-charcoal leading-tight mb-5 break-words">
            {post.title}
          </h1>
          <p className="text-luna-gray text-sm">
            Por <strong className="text-luna-charcoal">{post.author}</strong>
            {" · "}
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            {" · "}
            {post.readingMinutes} min de leitura
          </p>
        </header>

        {post.coverUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.coverUrl}
            alt={post.coverAlt}
            className="w-full aspect-[16/9] object-cover rounded-3xl shadow-md mb-10"
          />
        )}

        {/* O HTML é higienizado no painel antes de ser salvo. */}
        <div className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />

        <aside className="mt-14 rounded-3xl bg-[#0A2B53] text-white p-8 md:p-10">
          <h2 className="font-display text-2xl mb-3">Ficou com alguma dúvida?</h2>
          <p className="text-white/80 leading-relaxed mb-6">
            Este artigo é informativo e não substitui uma avaliação individual. Converse com a
            nossa equipe sobre o desenvolvimento do seu filho.
          </p>
          <a
            href={whatsappLink(geral, `Olá! Li o artigo "${post.title}" e quero tirar uma dúvida.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-white text-[#315888] px-7 py-3.5 rounded-full font-semibold hover:shadow-xl transition-shadow duration-200"
          >
            Falar pelo WhatsApp
          </a>
        </aside>
      </article>

      {related.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 mt-20">
          <h2 className="font-display text-2xl md:text-3xl text-luna-charcoal mb-8">
            Continue lendo
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {related.map((item) => (
              <PostCard key={item.slug} post={item} />
            ))}
          </div>
        </section>
      )}
    </BlogShell>
  );
}
