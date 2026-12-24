import Link from "next/link";
import type { PostSummary } from "@/lib/cms";
import { formatDate } from "@/lib/site";

export default function PostCard({ post }: { post: PostSummary }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315888]"
    >
      <div className="aspect-[16/10] bg-gradient-to-br from-[#E8EEF5] to-[#E3EBF4] overflow-hidden">
        {post.coverUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.coverUrl}
            alt={post.coverAlt}
            loading="lazy"
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        {post.category && (
          <span className="self-start bg-[#E8EEF5] text-[#315888] text-xs px-3 py-1 rounded-full font-medium mb-3">
            {post.category}
          </span>
        )}
        <h3 className="font-display font-semibold text-luna-charcoal text-lg leading-snug mb-2 break-words group-hover:text-[#315888] transition-colors">
          {post.title}
        </h3>
        <p className="text-luna-gray text-sm leading-relaxed mb-5 line-clamp-3">{post.excerpt}</p>
        <p className="mt-auto text-luna-gray text-xs">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          {" · "}
          {post.readingMinutes} min de leitura
        </p>
      </div>
    </Link>
  );
}
