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

## Publicar na VPS (Dokploy)

O painel precisa de um endereço próprio com https (ex.: `painel.exemplo.com.br`), porque o site
carrega as imagens dele.

1. No DNS do domínio, crie um registro **A** do endereço do painel para o IP da VPS.
2. No Dokploy, crie um serviço do tipo **Compose** ligado a este repositório, branch `main`, com o
   caminho do compose `./painel/docker-compose.yml`.
3. Em **Environment**, preencha:

   ```bash
   POSTGRES_PASSWORD=     # openssl rand -hex 24
   REVALIDATE_SECRET=     # openssl rand -hex 32
   PAINEL_URL=https://painel.exemplo.com.br
   SITE_URL=https://luna-clinic.vercel.app
   ```

4. Em **Domains**, aponte o endereço para o serviço `painel`, porta `3010`, com HTTPS e
   certificado Let's Encrypt.
5. Faça o deploy. As tabelas são criadas sozinhas. `https://painel.exemplo.com.br/api/health` deve
   responder `{"ok":true}`.
6. Crie um acesso para cada proprietária, no terminal do container `painel`:

   ```bash
   node scripts/usuario.mjs email@exemplo.com "Nome que assina os artigos"
   ```

   A senha aparece uma única vez, e cada uma pode trocá-la em **Minha conta**. O mesmo comando
   redefine a senha de quem a esqueceu.
7. Na Vercel, em **Settings → Environment Variables**, crie as duas variáveis abaixo e faça um
   novo deploy:

   | Variável | Valor |
   |---|---|
   | `PAINEL_URL` | o mesmo do Dokploy |
   | `REVALIDATE_SECRET` | o mesmo do Dokploy |

   Quando o site tiver domínio próprio, defina também `NEXT_PUBLIC_SITE_URL` na Vercel e troque
   `SITE_URL` no Dokploy.

Não troque `POSTGRES_PASSWORD` depois do primeiro deploy: o Postgres só lê essa senha ao criar o
banco.

## Backup

Os dados ficam em dois volumes: `banco` (textos e artigos) e `imagens`. Na VPS, veja os nomes dos
containers com `docker ps` e rode:

```bash
docker exec CONTAINER_DO_DB pg_dump -U luna luna | gzip > luna-banco.sql.gz
docker cp CONTAINER_DO_PAINEL:/dados/imagens ./luna-imagens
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
