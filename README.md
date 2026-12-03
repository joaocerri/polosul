# Polo Sul — Catálogo Online (Rio Claro - SP)

Plataforma de catálogo com experiência de marketplace para a **Polo Sul**, loja
multimarcas tradicional no bairro Santa Cruz, em Rio Claro - SP. O cliente
navega, filtra, monta o carrinho e finaliza o pedido **direto no WhatsApp** — sem
gateway de pagamento online.

## Stack

- **Next.js 14** (App Router) + **TypeScript**, export estático (`output: "export"`)
- **Tailwind CSS** (paleta P&B minimalista com apoio Azul Glacial / Verde WhatsApp)
- **Lucide React** (ícones)
- SSG/SEO: `sitemap.xml`, `robots.txt`, `llms.txt` e JSON-LD indexáveis
- Deploy em **GitHub Pages** via GitHub Actions

## Rodar localmente

```bash
npm install
npm run dev
# abre em http://localhost:3000
```

Build estático (gera a pasta `out/`):

```bash
npm run build
# servir localmente: npx serve out
```

## Estrutura

| Caminho | O que é |
| --- | --- |
| `src/config/store.config.ts` | **Arquivo central** com todos os dados reais da loja |
| `src/data/produtos.ts` | Catálogo **hardcoded** (5 linhas) — edite aqui para mudar produtos |
| `src/data/departamentos.ts` | Departamentos e categorias |
| `src/components/` | Header, Footer, carrinho, cards, checkout |
| `src/lib/viacep.ts` | Consulta de CEP (ViaCEP) para preencher o endereço |
| `src/app/` | Páginas e rotas (home, catálogo, produto, checkout, `robots`, `sitemap`, `llms.txt`) |

## Catálogo (hardcoded, client-side)

O site é 100% front-end estático, sem painel de gestão nem banco de dados. Os
produtos vivem em `src/data/produtos.ts` — para adicionar, editar ou tirar um
produto, altere esse arquivo e publique (o GitHub Actions refaz o build).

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

## Deploy no GitHub Pages

O site é um export estático publicado em
`https://<usuario>.github.io/<repo>` via GitHub Actions.

1. Já existe o workflow `.github/workflows/deploy.yml`.
2. No GitHub, vá em **Settings → Pages** e em **Build and deployment → Source**
   escolha **GitHub Actions**.
3. Faça push na branch `main`. O Actions roda `npm ci` + `npm run build` e
   publica a pasta `out/`.
4. O site fica em `https://<usuario>.github.io/<repo>/`.

> **basePath:** como o Pages serve em subpasta (`/<repo>`), o `next.config.mjs`
> aplica `basePath`/`assetPrefix` iguais ao nome do repositório. O padrão é
> `polosul` — se o repo tiver outro nome, altere a constante `repo` no
> `next.config.mjs`.

**Domínio próprio:** em **Settings → Pages → Custom domain** informe o domínio,
ajuste `url`/`NEXT_PUBLIC_SITE_URL` e zere o `basePath` (deixe `repo = ""`),
pois um domínio próprio serve na raiz.

Após o deploy, confira:
`/`, `/catalogo/`, `/llms.txt`, `/sitemap.xml`, `/robots.txt` e um produto.

> Observação: por ser estático, o `/llms.txt` é o arquivo em `public/llms.txt`
> (não mais uma rota dinâmica).
