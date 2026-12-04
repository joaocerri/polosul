# Polo Sul — Catálogo Online (Rio Claro - SP)

Plataforma de catálogo com experiência de marketplace para a **Polo Sul**, loja
multimarcas tradicional no bairro Santa Cruz, em Rio Claro - SP. O cliente
navega, filtra, monta o carrinho e finaliza o pedido **direto no WhatsApp** — sem
gateway de pagamento online.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (paleta P&B minimalista com apoio Azul Glacial / Verde WhatsApp)
- **Lucide React** (ícones)
- SEO: `sitemap.xml`, `robots.txt`, `llms.txt` e JSON-LD indexáveis
- Deploy na **Vercel**

## Rodar localmente

```bash
npm install
npm run dev
# abre em http://localhost:3000
# painel do catálogo: http://localhost:3000/admin
```

Build de produção:

```bash
npm run build
npm start
```

## Estrutura

| Caminho | O que é |
| --- | --- |
| `src/config/store.config.ts` | **Arquivo central** com todos os dados reais da loja |
| `src/data/produtos.json` | Catálogo (fonte de dados) — editado pelo painel |
| `src/data/produtos.ts` | Lê o JSON e expõe ao site |
| `src/data/departamentos.ts` | Departamentos e categorias |
| `src/lib/viacep.ts` | Consulta de CEP (ViaCEP) para preencher o endereço |
| `src/app/admin/` | Painel local (NÃO sobe no git) |

## Catálogo + painel local

O site é front-end estático, sem banco de dados. Os produtos ficam em
`src/data/produtos.json`.

Para gerenciar visualmente, rode `npm run dev` e abra
[localhost:3000/admin](http://localhost:3000/admin): um painel React para criar,
editar, ativar/desativar e excluir produtos. Ao salvar, ele grava o
`produtos.json` (via uma API route que só funciona em dev). Depois:

```bash
git add src/data/produtos.json
git commit -m "catalogo: atualizar produtos"
git push
```

A Vercel republica sozinha. **O painel (`/admin`, `/api/admin`) está no
`.gitignore` e não vai para a Vercel** — em produção essas rotas não existem.

## WhatsApp + endereço por CEP

O checkout monta a mensagem formatada e abre
`https://wa.me/5519971429434?text=...` (lógica em `src/lib/whatsapp.ts`). No modo
Entrega, ao digitar o CEP o endereço é preenchido automaticamente pela API
pública do [ViaCEP](https://viacep.com.br); se o CEP não existir, o cliente
digita à mão. O foco vai direto ao campo "Número".

## SEO + GEO

- Meta tags dinâmicas + Open Graph/Twitter por página e produto
- JSON-LD: `ClothingStore`/`LocalBusiness`, `Product`+`Offer`, `FAQPage`
- `/robots.txt` libera buscadores e crawlers de IA (GPTBot, ClaudeBot, PerplexityBot, etc.)
- `/sitemap.xml` gerado com todas as rotas e produtos
- `/llms.txt` no padrão [llmstxt.org](https://llmstxt.org)

## Deploy na Vercel

1. Suba o projeto para o GitHub.
2. Em [vercel.com](https://vercel.com), **Add New → Project** e importe o repositório.
3. A Vercel detecta Next.js sozinha (build `next build`, sem ajustes).
4. Em **Settings → Environment Variables**, defina:
   - `NEXT_PUBLIC_SITE_URL` = a URL final (ex: `https://polosul.vercel.app` ou domínio próprio).
5. **Deploy**. Em **Settings → Domains**, adicione um domínio próprio se quiser.

Ou via CLI:

```bash
npm i -g vercel
vercel          # cria/importa o projeto
vercel --prod   # publica em produção
```

A cada `git push` na branch de produção a Vercel republica automaticamente.

Após o deploy, confira: `/`, `/catalogo`, `/llms.txt`, `/sitemap.xml`,
`/robots.txt` e um produto. A rota `/admin` **não existe em produção** (é local).
