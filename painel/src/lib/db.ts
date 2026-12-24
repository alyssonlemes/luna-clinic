import { Pool, type QueryResultRow } from "pg";

const globalForDb = globalThis as unknown as { lunaPool?: Pool };

function pool() {
  if (!globalForDb.lunaPool) {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL não configurada.");
    globalForDb.lunaPool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
    globalForDb.lunaPool.on("error", (error) => console.error("[db]", error.message));
  }
  return globalForDb.lunaPool;
}

export async function query<T extends QueryResultRow>(sql: string, params: unknown[] = []) {
  return (await pool().query<T>(sql, params)).rows;
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  name text NOT NULL,
  password_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash text PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL
);

CREATE TABLE IF NOT EXISTS posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  excerpt text NOT NULL DEFAULT '',
  cover_url text,
  cover_alt text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT '',
  html text NOT NULL DEFAULT '',
  published boolean NOT NULL DEFAULT false,
  published_at timestamptz,
  author_id uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS posts_published_idx ON posts (published, published_at DESC);

CREATE TABLE IF NOT EXISTS site_content (
  section text PRIMARY KEY,
  data jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid REFERENCES users(id) ON DELETE SET NULL
);
`;

/** Cria as tabelas que faltarem. Roda sempre que o painel inicia. */
export async function migrate() {
  const client = await pool().connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(7201)");
    await client.query(SCHEMA);
    await client.query("DELETE FROM sessions WHERE expires_at < now()");
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

/** Na VPS o Postgres pode demorar um pouco mais que o painel para subir. */
export async function migrateWithRetry() {
  for (let attempt = 1; ; attempt++) {
    try {
      return await migrate();
    } catch (error) {
      if (attempt >= 10) throw error;
      console.warn(`[db] Banco indisponível (tentativa ${attempt}): ${(error as Error).message}`);
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }
}
