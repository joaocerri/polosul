"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingBag, MessageCircle, Check, Minus, Plus } from "lucide-react";
import type { Produto } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import { formatarPreco, descontoPercentual } from "@/lib/format";
import { nomeDepartamento } from "@/data/departamentos";

export default function ProductDetail({ produto }: { produto: Produto }) {
  const router = useRouter();
  const { adicionar } = useCart();
  const [imgAtiva, setImgAtiva] = useState(0);
  const [variacao, setVariacao] = useState("");
  const [qtd, setQtd] = useState(1);
  const [obs, setObs] = useState("");
  const [erro, setErro] = useState(false);
  const [ok, setOk] = useState(false);

  const desconto = produto.precoDe
    ? descontoPercentual(produto.precoDe, produto.preco)
    : 0;

  function montarItem() {
    const v = produto.variacoes.find((x) => x.id === variacao)!;
    return {
      produtoId: produto.id,
      slug: produto.slug,
      nome: produto.nome,
      marca: produto.marca,
      preco: produto.preco,
      imagem: produto.imagens[0],
      variacaoId: v.id,
      variacaoRotulo: `${produto.variacaoRotulo}: ${v.rotulo}`,
      quantidade: qtd,
      observacao: obs.trim() || undefined,
    };
  }

  function adicionarCarrinho(irCheckout = false) {
    if (!variacao) {
      setErro(true);
      return;
    }
    adicionar(montarItem());
    if (irCheckout) {
      router.push("/checkout");
      return;
    }
    setOk(true);
    setTimeout(() => setOk(false), 1200);
  }

  return (
    <div className="container-base py-8">
      <nav className="mb-5 text-xs text-gray-500">
        {nomeDepartamento(produto.departamento)} · {produto.categoria}
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Galeria */}
        <div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-borda bg-gelo">
            <Image
              src={produto.imagens[imgAtiva]}
              alt={produto.nome}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            {desconto > 0 && (
              <span className="badge absolute left-3 top-3 bg-alerta text-white">
                -{desconto}%
              </span>
            )}
          </div>
          {produto.imagens.length > 1 && (
            <div className="mt-3 flex gap-2">
              {produto.imagens.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setImgAtiva(i)}
                  className={`relative h-20 w-16 overflow-hidden rounded-lg border ${
                    imgAtiva === i ? "border-preto" : "border-borda"
                  }`}
                >
                  <Image src={src} alt="" fill sizes="64px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Informações */}
        <div>
          <span className="text-xs font-medium uppercase tracking-wide text-gray-400">
            {produto.marca}
          </span>
          <h1 className="mt-1 font-serif text-3xl font-bold tracking-tight text-preto sm:text-4xl">
            {produto.nome}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            {produto.precoDe && (
              <span className="text-base text-gray-400 line-through">
                {formatarPreco(produto.precoDe)}
              </span>
            )}
            <span className="font-display text-3xl font-extrabold text-preto">
              {formatarPreco(produto.preco)}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-grafite">
            {produto.descricao}
          </p>

          {/* Variação */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <span className="label-base mb-0">
                {produto.variacaoRotulo} <span className="text-alerta">*</span>
              </span>
              {produto.guiaTamanho && (
                <span className="text-xs text-gray-500">{produto.guiaTamanho}</span>
              )}
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {produto.variacoes.map((v) => (
                <button
                  key={v.id}
                  disabled={!v.disponivel}
                  onClick={() => {
                    setVariacao(v.id);
                    setErro(false);
                  }}
                  className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                    !v.disponivel
                      ? "cursor-not-allowed border-borda text-gray-300 line-through"
                      : variacao === v.id
                        ? "border-preto bg-preto text-white"
                        : "border-borda text-grafite hover:border-preto"
                  }`}
                >
                  {v.rotulo}
                </button>
              ))}
            </div>
            {erro && (
              <p className="mt-2 text-sm text-alerta">
                Selecione {produto.variacaoRotulo.toLowerCase()} para continuar.
              </p>
            )}
          </div>

          {/* Observação */}
          <div className="mt-5">
            <label className="label-base">Observação no item (opcional)</label>
            <input
              value={obs}
              onChange={(e) => setObs(e.target.value)}
              placeholder="Ex: embrulhar para presente"
              className="input-base"
            />
          </div>

          {/* Quantidade + ações */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-lg border border-borda">
              <button
                onClick={() => setQtd((q) => Math.max(1, q - 1))}
                className="px-3 py-3 text-grafite hover:text-preto"
                aria-label="Diminuir"
              >
                <Minus size={16} />
              </button>
              <span className="min-w-10 text-center font-medium">{qtd}</span>
              <button
                onClick={() => setQtd((q) => q + 1)}
                className="px-3 py-3 text-grafite hover:text-preto"
                aria-label="Aumentar"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              onClick={() => adicionarCarrinho(false)}
              className={`btn-primario flex-1 ${ok ? "!bg-zap" : ""}`}
            >
              {ok ? (
                <>
                  <Check size={18} /> Adicionado
                </>
              ) : (
                <>
                  <ShoppingBag size={18} /> Adicionar ao carrinho
                </>
              )}
            </button>
          </div>

          <button
            onClick={() => adicionarCarrinho(true)}
            className="btn-zap mt-3 w-full"
          >
            <MessageCircle size={18} /> Compra rápida pelo WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
