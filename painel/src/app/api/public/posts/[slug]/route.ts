import { getPublishedPost } from "@/lib/posts";
import { publicPost } from "@/lib/public-api";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const post = await getPublishedPost((await params).slug);
  if (!post) return Response.json({ message: "Artigo não encontrado." }, { status: 404 });
  return Response.json(publicPost(post));
}
