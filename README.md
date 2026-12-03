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

## Como funciona a URL (basePath)

O site é um **export estático** (pasta `out/`). Onde a URL base fica depende de
onde você hospeda — é controlado pela variável `BASE_PATH` no build:

| Destino | URL | `BASE_PATH` no build |
| --- | --- | --- |
| Hospedagem na **raiz** (Netlify, Vercel, Hostinger, S3, domínio próprio) | `seudominio.com/` | vazio (padrão) |
| GitHub Pages de projeto | `usuario.github.io/polosul/` | `/polosul` |
| Subpasta qualquer | `site.com/pasta/` | `/pasta` |

O padrão é **vazio** (raiz) — ideal para upload direto.

## Opção A — Upload manual (qualquer hospedagem)

Serve o site na raiz do domínio. Nenhum basePath.

```bash
npm install
npm run build        # gera a pasta out/
```

Suba **o conteúdo de `out/`** para a raiz do seu servidor/hospedagem
(ou arraste a pasta no Netlify Drop, etc.). Pronto.

Se o host for uma **subpasta** (ex: `site.com/loja/`), faça o build assim:

```bash
# Windows PowerShell
$env:BASE_PATH="/loja"; npm run build
# Linux/macOS
BASE_PATH=/loja npm run build
```

## Opção B — GitHub Pages (automático)

Publica em `https://<usuario>.github.io/<repo>/` via GitHub Actions.

1. O workflow `.github/workflows/deploy.yml` já define `BASE_PATH=/polosul`.
2. Em **Settings → Pages → Source**, escolha **GitHub Actions**.
3. Push na branch `main` → o Actions faz o build e publica.

> Repo com outro nome? Troque `/polosul` pelo nome no `env: BASE_PATH` do
> workflow.

**Domínio próprio:** no Pages, em **Custom domain**, informe o domínio e
remova o `BASE_PATH` do workflow (domínio próprio serve na raiz). Ajuste
também `NEXT_PUBLIC_SITE_URL`.

Após o deploy, confira:
`/`, `/catalogo/`, `/llms.txt`, `/sitemap.xml`, `/robots.txt` e um produto.

> Observação: por ser estático, o `/llms.txt` é o arquivo em `public/llms.txt`
> (não mais uma rota dinâmica).
