import { createHash, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { hashPassword, verifyPassword } from "../../scripts/senha.mjs";
import { query } from "./db";
import { env } from "./env";

const COOKIE = "luna_sessao";
const SESSION_DAYS = 30;

export type User = { id: string; email: string; name: string };

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

// ---- Limite de tentativas (em memória: o painel roda em um único processo)

const WINDOW_MS = 15 * 60 * 1000;
const attempts = new Map<string, { count: number; resetAt: number }>();

function isBlocked(key: string, limit: number) {
  const entry = attempts.get(key);
  return !!entry && entry.resetAt > Date.now() && entry.count >= limit;
}

function registerFailure(key: string) {
  const now = Date.now();
  for (const [k, entry] of attempts) if (entry.resetAt <= now) attempts.delete(k);
  const entry = attempts.get(key) ?? { count: 0, resetAt: now + WINDOW_MS };
  entry.count++;
  attempts.set(key, entry);
}

async function clientIp() {
  const h = await headers();
  // O último endereço é o que o proxy da VPS acrescentou; os anteriores vêm do cliente.
  return h.get("x-forwarded-for")?.split(",").pop()?.trim() || "local";
}

// ---- Sessão

export async function login(emailInput: string, password: string): Promise<string | null> {
  const email = emailInput.trim().toLowerCase();
  const ipKey = `ip:${await clientIp()}`;
  const emailKey = `email:${email}`;

  if (isBlocked(ipKey, 10) || isBlocked(emailKey, 30)) {
    return "Muitas tentativas. Aguarde 15 minutos e tente de novo.";
  }

  const [user] = await query<User & { password_hash: string }>(
    "SELECT id, email, name, password_hash FROM users WHERE email = $1",
    [email]
  );
  // Sem usuário, calcula um hash mesmo assim para o tempo de resposta não revelar o e-mail.
  const valid = user
    ? await verifyPassword(password, user.password_hash)
    : (await hashPassword(password), false);

  if (!user || !valid) {
    registerFailure(ipKey);
    registerFailure(emailKey);
    return "E-mail ou senha incorretos.";
  }

  attempts.delete(ipKey);
  attempts.delete(emailKey);
  await createSession(user.id);
  return null;
}

async function createSession(userId: string) {
  const token = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + SESSION_DAYS * 86_400_000);
  await query("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, $3)", [
    hashToken(token),
    userId,
    expires,
  ]);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: env.painelUrl.startsWith("https://"),
    path: "/",
    expires,
  });
}

export async function logout() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await query("DELETE FROM sessions WHERE token_hash = $1", [hashToken(token)]);
  jar.delete(COOKIE);
}

export const getUser = cache(async (): Promise<User | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const [user] = await query<User>(
    `SELECT u.id, u.email, u.name FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [hashToken(token)]
  );
  return user ?? null;
});

/** Para páginas: sem sessão, manda para o login. */
export async function requireUser() {
  const user = await getUser();
  if (!user) redirect("/login");
  return user;
}

export async function changePassword(user: User, current: string, next: string) {
  const [row] = await query<{ password_hash: string }>(
    "SELECT password_hash FROM users WHERE id = $1",
    [user.id]
  );
  if (!row || !(await verifyPassword(current, row.password_hash))) {
    return "A senha atual não confere.";
  }
  await query("UPDATE users SET password_hash = $2 WHERE id = $1", [
    user.id,
    await hashPassword(next),
  ]);
  await query("DELETE FROM sessions WHERE user_id = $1", [user.id]);
  await createSession(user.id);
  return null;
}
