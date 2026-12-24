"use server";

import { redirect } from "next/navigation";
import { changePassword, getUser, login, logout } from "@/lib/auth";
import { saveSection } from "@/lib/content";
import { cleanHtml, plainText, summarize } from "@/lib/html";
import { createPost, deletePost, getPostById, isPostId, listAuthors, updatePost } from "@/lib/posts";
import { refreshSite } from "@/lib/revalidate";
import { InvalidContent, isSectionKey, isUploadedImage, normalize, sections } from "@/lib/schema";

export type Result = { ok: boolean; message: string };

const EXPIRED: Result = {
  ok: false,
  message:
    "Sua sessão expirou. Entre de novo em outra aba e depois salve aqui, para não perder o que escreveu.",
};
const SLOW_SITE = "O site não respondeu agora e deve mostrar a mudança em até 5 minutos.";

const failure = (message: string): Result => ({ ok: false, message });

async function published(message: string): Promise<Result> {
  return { ok: true, message: (await refreshSite()) ? message : `${message} ${SLOW_SITE}` };
}

// ---- Acesso

export async function loginAction(_previous: string | null, form: FormData) {
  const error = await login(String(form.get("email") ?? ""), String(form.get("password") ?? ""));
  if (error) return error;
  redirect("/artigos");
}

export async function logoutAction() {
  await logout();
  redirect("/login");
}

export async function changePasswordAction(_previous: Result | null, form: FormData): Promise<Result> {
  const user = await getUser();
  if (!user) return EXPIRED;

  const next = String(form.get("next") ?? "");
  if (next.length < 10) return failure("A nova senha precisa ter pelo menos 10 caracteres.");
  if (next !== String(form.get("confirm") ?? "")) return failure("A confirmação não é igual à nova senha.");

  const error = await changePassword(user, String(form.get("current") ?? ""), next);
  return error ? failure(error) : { ok: true, message: "Senha alterada. Os outros aparelhos foram desconectados." };
}

// ---- Conteúdo da landing

export async function saveSectionAction(key: string, data: unknown): Promise<Result> {
  const user = await getUser();
  if (!user) return EXPIRED;
  if (!isSectionKey(key)) return failure("Este bloco não existe.");

  try {
    await saveSection(key, normalize(sections[key].fields, data), user.id);
  } catch (error) {
    if (error instanceof InvalidContent) return failure(error.message);
    throw error;
  }

  return published("Alterações publicadas no site.");
}

// ---- Artigos

export type SavedPost = { slug: string; published: boolean };

export type PostForm = {
  id: string;
  title: string;
  excerpt: string;
  coverUrl: string;
  coverAlt: string;
  category: string;
  authorId: string;
  html: string;
};

export async function savePostAction(
  form: PostForm,
  publish: boolean,
  isNew: boolean
): Promise<Result & { post?: SavedPost }> {
  const user = await getUser();
  if (!user) return EXPIRED;

  if (!isPostId(form.id)) return failure("Este artigo não existe.");
  const current = await getPostById(form.id);
  if (!current && !isNew) return failure("Este artigo foi excluído.");

  const field = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);
  const title = field(form.title, 160);
  if (!title) return failure("Dê um título ao artigo.");
  if (form.coverUrl && !isUploadedImage(form.coverUrl)) return failure("Envie a capa novamente.");

  const html = cleanHtml(String(form.html ?? ""));
  const text = plainText(html);
  if (publish && !text) return failure("Escreva o texto do artigo antes de publicar.");

  const authors = await listAuthors();
  const input = {
    title,
    excerpt: field(form.excerpt, 300) || summarize(text),
    coverUrl: form.coverUrl || null,
    coverAlt: field(form.coverAlt, 200),
    category: field(form.category, 40),
    html,
    authorId: authors.some((author) => author.id === form.authorId) ? form.authorId : user.id,
    published: publish,
  };

  const slug = current ? await updatePost(current, input) : await createPost(form.id, input);
  const post = { slug, published: publish };

  if (publish) {
    return { ...(await published(current?.published ? "Artigo atualizado no site." : "Artigo publicado.")), post };
  }
  if (current?.published) return { ...(await published("Artigo retirado do site e guardado como rascunho.")), post };
  return { ok: true, message: "Rascunho salvo.", post };
}

export async function deletePostAction(id: string): Promise<Result> {
  if (!(await getUser())) return EXPIRED;

  const post = await getPostById(id);
  if (post) {
    await deletePost(id);
    if (post.published) await refreshSite();
  }
  redirect("/artigos");
}
