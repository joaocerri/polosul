import type { Produto } from "@/lib/types";
import dados from "./produtos.json";

/**
 * Catálogo hardcoded. A FONTE DE VERDADE é produtos.json, editado pelo
 * painel Python local (admin/painel.py). Não edite este arquivo à mão para
 * produtos; rode o painel, salve, e ele regrava o JSON.
 */
export const produtosSeed: Produto[] = dados as Produto[];
