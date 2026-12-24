import { getSavedContent } from "@/lib/content";
import { withAbsoluteMedia } from "@/lib/public-api";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(withAbsoluteMedia(await getSavedContent()));
}
