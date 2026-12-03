# Painel do Catálogo — Polo Sul (local)

App Python com interface visual (Tkinter) para gerenciar os produtos do site
**sem painel online**. Ele edita o catálogo hardcoded direto no código.

## Como funciona

- A fonte de verdade dos produtos é `../src/data/produtos.json`.
- O site (`src/data/produtos.ts`) lê esse JSON no build.
- O painel abre, você cria/edita/remove produtos visualmente, clica em
  **Salvar no código** e ele regrava o `produtos.json`.
- Depois é só `git commit` + `git push` para o GitHub Actions republicar.

## Rodar

Precisa só de Python 3 (o Tkinter já vem junto). Nada para instalar.

```bash
# na raiz do projeto
python admin/painel.py
```

No Windows, dá para dar duplo clique em `admin/abrir-painel.bat`.

## O que dá para fazer

- Listar todos os produtos com departamento, marca, preço e status.
- **Novo produto**, editar, excluir.
- **Ativar/Desativar** (produto inativo não aparece no site).
- Definir nome, marca, departamento, categoria, descrição, preço, preço "De"
  (promoção), imagens (URLs) e variações (tamanhos/numeração/cores).

## Publicar as mudanças

Depois de **Salvar no código**:

```bash
git add src/data/produtos.json
git commit -m "catalogo: atualizar produtos"
git push
```

(Se estiver usando a branch de trabalho, faça o push nela e depois o merge em
`main`; o deploy do GitHub Pages roda a partir de `main`.)

## Recriar o JSON a partir do seed (uso raro)

Se precisar regerar o `produtos.json` do zero a partir do TypeScript:

```bash
node scripts/export_seed.mjs
```
