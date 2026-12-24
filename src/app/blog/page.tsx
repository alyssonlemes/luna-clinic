import type { Metadata } from "next";
import BlogShell from "@/components/blog/BlogShell";
import PostCard from "@/components/blog/PostCard";
import { getPosts, getSiteContent } from "@/lib/cms";

export const revalidate = 300;

const title = "Blog";
const description =
  "Artigos da equipe da LUNA sobre desenvolvimento infantil e fisioterapia pediátrica.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title: `${title} | LUNA Clinica`, description, url: "/blog", type: "website", locale: "pt_BR" },
};

export default async function BlogPage() {
  const [content, posts] = await Promise.all([getSiteContent(), getPosts()]);

  return (
    <BlogShell geral={content.geral}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <h1 className="font-display text-4xl md:text-5xl text-luna-charcoal mb-4">
            Blog da <em className="italic text-[#315888]">LUNA</em>
          </h1>
          <p className="text-luna-gray text-lg leading-relaxed">{description}</p>
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-luna-gray">Ainda não há artigos publicados.</p>
        )}
      </div>
    </BlogShell>
  );
}
