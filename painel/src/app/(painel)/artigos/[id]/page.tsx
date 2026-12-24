import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostForm from "@/components/post-form";
import { requireUser } from "@/lib/auth";
import { env } from "@/lib/env";
import { getPostById, listAuthors, listCategories } from "@/lib/posts";

export const metadata: Metadata = { title: "Editar artigo" };

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ novo?: string }>;
};

export default async function EditPostPage({ params, searchParams }: Props) {
  const user = await requireUser();
  const { id } = await params;
  const [post, authors, categories] = await Promise.all([
    getPostById(id),
    listAuthors(),
    listCategories(),
  ]);
  if (!post && (await searchParams).novo === undefined) notFound();

  return (
    <PostForm
      key={id}
      siteUrl={env.siteUrl}
      authors={authors}
      categories={categories}
      status={{ published: post?.published ?? false, slug: post?.slug ?? null }}
      initial={{
        id,
        title: post?.title ?? "",
        excerpt: post?.excerpt ?? "",
        coverUrl: post?.cover_url ?? "",
        coverAlt: post?.cover_alt ?? "",
        category: post?.category ?? "",
        authorId: post?.author_id ?? user.id,
        html: post?.html ?? "",
      }}
    />
  );
}
