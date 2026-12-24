import { env } from "./env";

/** Pede ao site para atualizar agora. Se falhar, ele atualiza sozinho em até 5 minutos. */
export async function refreshSite(): Promise<boolean> {
  try {
    const response = await fetch(`${env.siteUrl}/api/revalidate`, {
      method: "POST",
      headers: { authorization: `Bearer ${process.env.REVALIDATE_SECRET ?? ""}` },
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!response.ok) console.warn(`[site] Revalidação respondeu ${response.status}.`);
    return response.ok;
  } catch (error) {
    console.warn(`[site] Revalidação falhou: ${(error as Error).message}`);
    return false;
  }
}
