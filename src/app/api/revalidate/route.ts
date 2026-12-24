import { timingSafeEqual } from "crypto";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { CMS_TAG } from "@/lib/cms";

/** Chamado pelo painel depois de cada alteração, para o site atualizar na hora. */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  const received = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);

  if (!secret || received.length !== expected.length || !timingSafeEqual(received, expected)) {
    return NextResponse.json({ message: "Não autorizado." }, { status: 401 });
  }

  revalidateTag(CMS_TAG);
  return NextResponse.json({ ok: true });
}
