import Link from "next/link";
import PostCard from "@/components/blog/PostCard";
import type { PostSummary } from "@/lib/cms";

export default function LatestPosts({ posts }: { posts: PostSummary[] }) {
  return (
    <section id="blog" className="py-24 bg-[#F5F8FC] border-t border-[#315888]/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14 reveal">
          <span className="text-[#315888] text-sm font-semibold tracking-widest uppercase mb-3 block">
            Blog
          </span>
          <h2 className="font-display text-3xl md:text-4xl text-luna-charcoal">
            Últimos <em className="italic text-[#315888]">artigos</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-white text-luna-charcoal border border-[#315888]/30 px-8 py-4 rounded-full font-medium hover:border-[#315888] hover:shadow-sm transition-all duration-200"
          >
            Ver todos os artigos
          </Link>
        </div>
      </div>
    </section>
  );
}
