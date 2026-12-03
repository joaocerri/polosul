"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { carregarProdutos } from "@/lib/produtos-store";
import { formatarPreco } from "@/lib/format";
import type { Produto } from "@/lib/types";

export default function SearchBar() {
  const router = useRouter();
  const [termo, setTermo] = useState("");
  const [aberto, setAberto] = useState(false);
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setProdutos(carregarProdutos().filter((p) => p.ativo));
  }, []);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setAberto(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const sugestoes = useMemo(() => {
    const q = termo.trim().toLowerCase();
    if (q.length < 2) return [];
    return produtos
      .filter(
        (p) =>
          p.nome.toLowerCase().includes(q) ||
          p.marca.toLowerCase().includes(q) ||
          p.categoria.toLowerCase().includes(q),
      )
      .slice(0, 6);
  }, [termo, produtos]);

  function buscar(e?: React.FormEvent) {
    e?.preventDefault();
    const q = termo.trim();
    if (!q) return;
    setAberto(false);
    router.push(`/busca?q=${encodeURIComponent(q)}`);
  }

  return (
    <div ref={ref} className="relative w-full">
      <form onSubmit={buscar} className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          size={18}
        />
        <input
          type="search"
          value={termo}
          onChange={(e) => {
            setTermo(e.target.value);
            setAberto(true);
          }}
          onFocus={() => setAberto(true)}
          placeholder="Buscar produtos, marcas, categorias..."
          className="input-base pl-10 pr-9"
          aria-label="Buscar no catálogo"
        />
        {termo && (
          <button
            type="button"
            onClick={() => setTermo("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-preto"
            aria-label="Limpar busca"
          >
            <X size={16} />
          </button>
        )}
      </form>

      {aberto && sugestoes.length > 0 && (
        <ul className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl border border-borda bg-white shadow-xl">
          {sugestoes.map((p) => (
            <li key={p.id}>
              <button
                onClick={() => {
                  setAberto(false);
                  router.push(`/produto/${p.slug}`);
                }}
                className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition hover:bg-gelo"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-preto">
                    {p.nome}
                  </span>
                  <span className="block text-xs text-gray-500">{p.marca}</span>
                </span>
                <span className="shrink-0 text-sm font-semibold text-glacial">
                  {formatarPreco(p.preco)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
