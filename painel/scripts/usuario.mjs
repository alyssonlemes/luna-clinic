/**
 * Cria um acesso ao painel ou redefine a senha de um acesso existente.
 *
 *   npm run usuario -- email@exemplo.com "Nome que assina os artigos"
 *
 * A senha é gerada e mostrada uma única vez. Para escolher a senha, defina SENHA.
 */
import { randomBytes } from "node:crypto";
import { createRequire } from "node:module";
import { hashPassword } from "./senha.mjs";

const pg = createRequire(import.meta.url)("pg");

const [emailArg, name] = process.argv.slice(2);
const email = emailArg?.trim().toLowerCase();

if (!email?.includes("@")) {
  console.error('Uso: npm run usuario -- email@exemplo.com "Nome"');
  process.exit(1);
}

const password = process.env.SENHA || randomBytes(9).toString("base64url");
if (password.length < 10) {
  console.error("A senha precisa ter pelo menos 10 caracteres.");
  process.exit(1);
}

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

try {
  const hash = await hashPassword(password);
  const updated = await client.query(
    "UPDATE users SET password_hash = $2, name = COALESCE($3, name) WHERE email = $1 RETURNING id",
    [email, hash, name?.trim() || null]
  );

  if (updated.rowCount) {
    await client.query("DELETE FROM sessions WHERE user_id = $1", [updated.rows[0].id]);
    console.log(`Senha redefinida para ${email}.`);
  } else {
    if (!name?.trim()) {
      console.error('Acesso novo: informe também o nome. Ex.: npm run usuario -- ana@exemplo.com "Ana Souza"');
      process.exitCode = 1;
    } else {
      await client.query("INSERT INTO users (email, name, password_hash) VALUES ($1, $2, $3)", [
        email,
        name.trim(),
        hash,
      ]);
      console.log(`Acesso criado para ${email}.`);
    }
  }

  if (!process.exitCode && !process.env.SENHA) console.log(`Senha: ${password}`);
} finally {
  await client.end();
}
