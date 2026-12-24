import { getUser } from "@/lib/auth";
import { MAX_UPLOAD_BYTES, saveImage } from "@/lib/media";

const fail = (message: string, status: number) => Response.json({ message }, { status });

export async function POST(request: Request) {
  if (!(await getUser())) return fail("Sua sessão expirou. Entre novamente.", 401);

  const tooBig = "A imagem passa de 15 MB. Escolha uma menor.";
  if (Number(request.headers.get("content-length")) > MAX_UPLOAD_BYTES + 10_000) {
    return fail(tooBig, 413);
  }

  const file = (await request.formData()).get("file");
  if (!(file instanceof File) || file.size === 0) return fail("Nenhuma imagem recebida.", 400);
  if (file.size > MAX_UPLOAD_BYTES) return fail(tooBig, 413);

  try {
    return Response.json({ url: await saveImage(Buffer.from(await file.arrayBuffer())) });
  } catch (error) {
    console.warn(`[upload] ${(error as Error).message}`);
    return fail("Não consegui ler este arquivo. Use uma foto em JPG, PNG ou WebP.", 422);
  }
}
