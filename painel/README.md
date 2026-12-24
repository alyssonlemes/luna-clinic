# Painel LUNA

Painel onde as proprietárias escrevem os artigos do blog e mudam os textos e as imagens da
página inicial. Roda na VPS; o site continua na Vercel.

```
Painel (VPS) ── avisa que algo mudou ──▶ Site (Vercel)
     ▲                                      │
     └────────── lê textos e artigos ───────┘
```

- **Painel fora do ar:** o site continua no ar com a última versão publicada.
- **Aviso falhou:** o site se atualiza sozinho em até 5 minutos.
- **Blog:** a aba aparece no site quando o primeiro artigo é publicado.

## Publicar na VPS

Você precisa de Docker, nginx e um endereço apontado para a VPS (ex.: `painel.exemplo.com.br`).
O painel precisa de https, porque o site carrega as imagens dele.

1. Clone o repositório na VPS e entre na pasta `painel`.
2. Crie o arquivo `.env`:

   ```bash
   POSTGRES_PASSWORD=     # openssl rand -hex 24
   REVALIDATE_SECRET=     # openssl rand -hex 32
   PAINEL_URL=https://painel.exemplo.com.br
   SITE_URL=https://luna-clinic.vercel.app
   ```

3. Suba o painel e o banco. As tabelas são criadas sozinhas:

   ```bash
   docker compose up -d --build
   ```

4. Copie `nginx.exemplo.conf` para `/etc/nginx/sites-available/luna-painel`, troque o endereço,
   ative o site e gere o certificado com o `certbot`.
5. Crie um acesso para cada proprietária. A senha aparece uma única vez, e cada uma pode
   trocá-la em **Minha conta**:

   ```bash
   docker compose exec painel node scripts/usuario.mjs email@exemplo.com "Nome que assina os artigos"
   ```

   O mesmo comando redefine a senha de quem a esqueceu.
6. Na Vercel, em **Settings → Environment Variables**, crie as duas variáveis abaixo e faça um
   novo deploy:

   | Variável | Valor |
   |---|---|
   | `PAINEL_URL` | o mesmo do `.env` |
   | `REVALIDATE_SECRET` | o mesmo do `.env` |

   Quando o site tiver domínio próprio, defina também `NEXT_PUBLIC_SITE_URL` na Vercel e troque
   `SITE_URL` no `.env` do painel.

## Backup

Os dados ficam em dois volumes: `banco` (textos e artigos) e `imagens`.

```bash
docker compose exec -T db pg_dump -U luna luna | gzip > luna-banco.sql.gz
docker compose cp painel:/dados/imagens ./luna-imagens
```

## Atualizar

```bash
git pull && docker compose up -d --build
```

## Rodar no computador

Precisa de um Postgres local. Copie `.env.example` para `.env`, ajuste o `DATABASE_URL` e rode:

```bash
npm install
npm run dev          # http://localhost:3010 (cria as tabelas)
npm run usuario -- email@exemplo.com "Nome"
```

Para o site ler o painel local, crie `.env.local` na raiz com `PAINEL_URL=http://localhost:3010`
e o mesmo `REVALIDATE_SECRET`.

## Onde mexer

| Para | Arquivo |
|---|---|
| Criar ou mudar um campo editável | `../src/content/site-content.ts` e `src/lib/schema.ts` |
| Mudar a aparência do texto dos artigos, no site e no editor | `../src/content/post-body.css` |
| Banco de dados | `src/lib/db.ts` |
