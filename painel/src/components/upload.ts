export const IMAGE_TYPES = "image/jpeg,image/png,image/webp";

/** Envia a imagem e devolve o endereço dela, ou lança um erro com texto para a tela. */
export async function uploadImage(file: File): Promise<string> {
  const body = new FormData();
  body.append("file", file);

  let response: Response;
  try {
    response = await fetch("/api/upload", { method: "POST", body });
  } catch {
    throw new Error("Sem conexão com o painel. Confira a internet e tente de novo.");
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(
      data?.message ??
        (response.status === 413 ? "A imagem é grande demais." : "Não foi possível enviar a imagem.")
    );
  }
  return data.url;
}
