/**
 * Prefixa um caminho de arquivo em /public com o basePath do deploy.
 *
 * Em export estático no GitHub Pages o site vive em /<repo>, mas o next/image
 * NÃO aplica o basePath ao src de assets em /public — então a imagem some no
 * remoto (404). Aqui adicionamos o prefixo manualmente a partir de
 * NEXT_PUBLIC_BASE_PATH (definido em next.config.mjs). No dev o prefixo é "".
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${BASE}${p}`;
}
