import { env } from "./env";

let repeat: NodeJS.Timeout | undefined;

/**
 * Pede ao site para atualizar agora. Se falhar, ele atualiza sozinho em até 5 minutos.
 *
 * O aviso se repete depois de alguns segundos: quando duas publicações acontecem quase
 * juntas, o site pode terminar de montar a página da primeira já com o aviso da segunda
 * recebido, e guardaria a versão antiga.
 */
export async function refreshSite(): Promise<boolean> {
  clearTimeout(repeat);
  repeat = setTimeout(notifySite, 4000);
  return notifySite();
}

async function notifySite(): Promise<boolean> {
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
