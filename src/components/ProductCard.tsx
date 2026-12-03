"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Plus, Check } from "lucide-react";
import type { Produto } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import { formatarPreco, descontoPercentual } from "@/lib/format";
import { nomeDepartamento } from "@/data/departamentos";

export default function ProductCard({ produto }: { produto: Produto }) {
  const { adicionar } = useCart();
  const [variacao, setVariacao] = useState("");
  const [erro, setErro] = useState(false);
  const [ok, setOk] = useState(false);

  const disponiveis = produto.variacoes.filter((v) => v.disponivel);
  const desconto = produto.precoDe
    ? descontoPercentual(produto.precoDe, produto.preco)
    : 0;

  function handleAdd() {
    if (!variacao) {
      setErro(true);
      return;
    }
    const v = produto.variacoes.find((x) => x.id === variacao)!;
    adicionar({
      produtoId: produto.id,
      slug: produto.slug,
      nome: produto.nome,
      marca: produto.marca,
      preco: produto.preco,
      imagem: produto.imagens[0],
      variacaoId: v.id,
      variacaoRotulo: `${produto.variacaoRotulo}: ${v.rotulo}`,
      quantidade: 1,
    });
    setOk(true);
    setTimeout(() => setOk(false), 1200);
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-borda bg-white transition hover:shadow-lg">
      <Link href={`/produto/${produto.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-gelo">
        <Image
          src={produto.imagens[0]}
          alt={produto.nome}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {produto.imagens[1] && (
          <Image
            src={produto.imagens[1]}
            alt=""
            fill
            sizes="(max-width: 640px) 50vw, 25vw"
            className="object-cover opacity-0 transition duration-500 group-hover:opacity-100"
          />
        )}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {produto.novo && (
            <span className="badge bg-glacial text-white">Novo</span>
          )}
          {desconto > 0 && (
            <span className="badge bg-alerta text-white">-{desconto}%</span>
          )}
          {produto.destaque && !produto.novo && (
            <span className="badge bg-glacialClaro text-white">Destaque</span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-3">
        <span className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
          {nomeDepartamento(produto.departamento)} · {produto.marca}
        </span>
        <Link
          href={`/produto/${produto.slug}`}
          className="mt-0.5 line-clamp-2 text-sm font-semibold text-preto hover:text-glacial"
        >
          {produto.nome}
        </Link>

        <div className="mt-1.5 flex items-baseline gap-2">
          {produto.precoDe && (
            <span className="text-xs text-gray-400 line-through">
              {formatarPreco(produto.precoDe)}
            </span>
          )}
          <span className="font-display text-lg font-extrabold text-preto">
            {formatarPreco(produto.preco)}
          </span>
        </div>

        {/* Seletor rápido de variação */}
        <div className="mt-2 flex flex-wrap gap-1">
          {disponiveis.map((v) => (
            <button
              key={v.id}
              onClick={() => {
                setVariacao(v.id);
                setErro(false);
              }}
              className={`rounded-md border px-2 py-1 text-xs font-medium transition ${
                variacao === v.id
                  ? "border-preto bg-preto text-white"
                  : "border-borda text-grafite hover:border-preto"
              }`}
            >
              {v.rotulo}
            </button>
          ))}
        </div>
        {erro && (
          <p className="mt-1 text-xs text-alerta">Selecione {produto.variacaoRotulo.toLowerCase()}.</p>
        )}

        <button
          onClick={handleAdd}
          className={`mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-white transition ${
            ok ? "bg-zap" : "bg-preto hover:bg-grafite"
          }`}
        >
          {ok ? (
            <>
              <Check size={16} /> Adicionado
            </>
          ) : (
            <>
              <Plus size={16} /> Adicionar
            </>
          )}
        </button>
      </div>
    </article>
  );
}
