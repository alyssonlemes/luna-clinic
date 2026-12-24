import { query } from "./db";
import { slugify } from "./html";

export type PostRow = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  cover_url: string | null;
  cover_alt: string;
  category: string;
  html: string;
  published: boolean;
  published_at: Date | null;
  author_id: string | null;
  author_name: string;
  created_at: Date;
  updated_at: Date;
};

export type PostInput = {
  title: string;
  excerpt: string;
  coverUrl: string | null;
  coverAlt: string;
  category: string;
  html: string;
  authorId: string;
  published: boolean;
};

const SELECT = `SELECT p.*, COALESCE(u.name, 'Equipe LUNA') AS author_name
  FROM posts p LEFT JOIN users u ON u.id = p.author_id`;

export function listPosts() {
  return query<PostRow>(`${SELECT} ORDER BY p.published, p.published_at DESC, p.updated_at DESC`);
}

export function listPublishedPosts() {
  return query<PostRow>(`${SELECT} WHERE p.published ORDER BY p.published_at DESC`);
}

export async function getPublishedPost(slug: string) {
  const [post] = await query<PostRow>(`${SELECT} WHERE p.published AND p.slug = $1`, [slug]);
  return post ?? null;
}

export const isPostId = (id: unknown): id is string =>
  typeof id === "string" && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(id);

export async function getPostById(id: string) {
  if (!isPostId(id)) return null;
  const [post] = await query<PostRow>(`${SELECT} WHERE p.id = $1`, [id]);
  return post ?? null;
}

export async function listCategories() {
  const rows = await query<{ category: string }>(
    "SELECT DISTINCT category FROM posts WHERE category <> '' ORDER BY category"
  );
  return rows.map((row) => row.category);
}

export function listAuthors() {
  return query<{ id: string; name: string }>("SELECT id, name FROM users ORDER BY name");
}

async function freeSlug(title: string, ignoreId: string | null) {
  const base = slugify(title);
  const rows = await query<{ slug: string }>(
    "SELECT slug FROM posts WHERE (slug = $1 OR slug LIKE $1 || '-%') AND id IS DISTINCT FROM $2::uuid",
    [base, ignoreId]
  );
  const taken = new Set(rows.map((row) => row.slug));
  if (!taken.has(base)) return base;
  let n = 2;
  while (taken.has(`${base}-${n}`)) n++;
  return `${base}-${n}`;
}

export async function createPost(id: string, input: PostInput) {
  const slug = await freeSlug(input.title, null);
  await query(
    `INSERT INTO posts (id, slug, title, excerpt, cover_url, cover_alt, category, html, author_id, published, published_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, CASE WHEN $10 THEN now() END)`,
    [
      id, slug,
      input.title, input.excerpt, input.coverUrl, input.coverAlt, input.category, input.html,
      input.authorId, input.published,
    ]
  );
  return slug;
}

export async function updatePost(current: PostRow, input: PostInput) {
  // Depois da primeira publicação o endereço não muda, para não quebrar links já compartilhados.
  const slug = current.published_at ? current.slug : await freeSlug(input.title, current.id);
  await query(
    `UPDATE posts SET slug = $2, title = $3, excerpt = $4, cover_url = $5, cover_alt = $6, category = $7,
       html = $8, author_id = $9, published = $10,
       published_at = COALESCE(published_at, CASE WHEN $10 THEN now() END), updated_at = now()
     WHERE id = $1`,
    [
      current.id, slug, input.title, input.excerpt, input.coverUrl, input.coverAlt, input.category,
      input.html, input.authorId, input.published,
    ]
  );
  return slug;
}

export async function deletePost(id: string) {
  await query("DELETE FROM posts WHERE id = $1", [id]);
}
