"use client";

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { carregarProdutos } from "@/lib/produtos-store";
import type { Produto } from "@/lib/types";

export default function ProdutosDestaque() {
  const [produtos, setProdutos] = useState<Produto[]>([]);

  useEffect(() => {
    const todos = carregarProdutos().filter((p) => p.ativo);
    const destaques = todos.filter((p) => p.destaque || p.novo).slice(0, 8);
    setProdutos(destaques.length ? destaques : todos.slice(0, 8));
  }, []);

  if (produtos.length === 0) return null;

  return (
    <section className="bg-gelo">
      <div className="container-base py-12">
        <h2 className="font-display text-2xl font-extrabold text-preto">
          Destaques da semana
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Seleção de novidades e ofertas das cinco linhas da Polo Sul.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {produtos.map((p) => (
            <ProductCard key={p.id} produto={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
