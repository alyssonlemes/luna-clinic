import { readImage } from "@/lib/media";

export async function GET(_request: Request, { params }: { params: Promise<{ arquivo: string }> }) {
  const image = await readImage((await params).arquivo);
  if (!image) return new Response("Imagem não encontrada.", { status: 404 });

  return new Response(new Uint8Array(image.data), {
    headers: {
      "Content-Type": image.type,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
