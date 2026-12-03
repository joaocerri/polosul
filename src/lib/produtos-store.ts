import type { Produto } from "@/lib/types";
import { produtosSeed } from "@/data/produtos";

const STORAGE_KEY = "polosul:produtos";

/**
 * Lê os produtos do localStorage (editados no /admin) ou cai no seed inicial.
 * Usado apenas no cliente. No servidor, use produtosSeed diretamente.
 */
export function carregarProdutos(): Produto[] {
  if (typeof window === "undefined") return produtosSeed;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return produtosSeed;
    const parsed = JSON.parse(raw) as Produto[];
    if (!Array.isArray(parsed) || parsed.length === 0) return produtosSeed;
    return parsed;
  } catch {
    return produtosSeed;
  }
}

export function salvarProdutos(produtos: Produto[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(produtos));
}

export function resetarProdutos(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}
