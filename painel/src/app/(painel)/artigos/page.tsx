import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { listPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "Artigos" };

export default async function PostsPage() {
  await requireUser();
  const posts = await listPosts();

  return (
    <>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Artigos</h1>
        {posts.length > 0 && (
          <Link href="/artigos/novo" className="btn btn-primary"><Plus size={17} /> Novo artigo</Link>
        )}
      </div>

      {posts.length === 0 ? (
        <div className="panel max-w-xl">
          <h2 className="mb-2 text-lg font-semibold">Escreva o primeiro artigo</h2>
          <p className="mb-6 text-slate">
            A aba Blog aparece no site quando o primeiro artigo for publicado. Enquanto for
            rascunho, só vocês veem.
          </p>
          <Link href="/artigos/novo" className="btn btn-primary"><Plus size={17} /> Novo artigo</Link>
        </div>
      ) : (
        <ul className="overflow-hidden rounded-xl border border-line bg-white">
          {posts.map((post) => (
            <li key={post.id} className="border-b border-line last:border-b-0">
              <Link href={`/artigos/${post.id}`} className="flex items-center gap-4 p-4 transition-colors hover:bg-page -outline-offset-2">
                <span className="h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-soft">
                  {post.cover_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={post.cover_url} alt="" className="size-full object-cover" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 wrap-anywhere font-semibold">{post.title}</span>
                  <span className="mt-0.5 block text-sm text-slate">
                    {post.published && post.published_at
                      ? `Publicado em ${formatDate(post.published_at)}`
                      : `Editado em ${formatDate(post.updated_at)}`}
                    {" · "}{post.author_name}
                  </span>
                </span>
                {!post.published && (
                  <span className="shrink-0 rounded-md bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-900">Rascunho</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
