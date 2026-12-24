import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";

/** O artigo já nasce com endereço próprio, para a tela não trocar no primeiro salvamento. */
export default async function NewPostPage() {
  await requireUser();
  redirect(`/artigos/${randomUUID()}?novo`);
}
