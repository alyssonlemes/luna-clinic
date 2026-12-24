import { listPublishedPosts } from "@/lib/posts";
import { publicSummary } from "@/lib/public-api";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({ posts: (await listPublishedPosts()).map(publicSummary) });
}
