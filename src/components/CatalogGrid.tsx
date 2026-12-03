"use client";

import { useEffect, useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import ProductCard from "./ProductCard";
import { carregarProdutos } from "@/lib/produtos-store";
import type { DepartamentoId, Produto } from "@/lib/types";
import { departamentos } from "@/data/departamentos";

type Ordem = "relevancia" | "menor" | "maior" | "novidades";

interface Props {
  departamentoFixo?: DepartamentoId;
  termoBusca?: string;
  titulo?: string;
}

export default function CatalogGrid({ departamentoFixo, termoBusca, titulo }: Props) {
  const [todos, setTodos] = useState<Produto[]>([]);
  const [ordem, setOrdem] = useState<Ordem>("relevancia");
  const [dep, setDep] = useState<DepartamentoId | "">(departamentoFixo ?? "");
  const [categoria, setCategoria] = useState("");
  const [marca, setMarca] = useState("");
  const [precoMax, setPrecoMax] = useState<number>(0);
  const [variacao, setVariacao] = useState("");
  const [soDisponiveis, setSoDisponiveis] = useState(false);
  const [filtrosAbertos, setFiltrosAbertos] = useState(false);

  useEffect(() => {
    setTodos(carregarProdutos().filter((p) => p.ativo));
  }, []);

  useEffect(() => {
    if (departamentoFixo) setDep(departamentoFixo);
  }, [departamentoFixo]);

  const marcas = useMemo(
    () => [...new Set(todos.map((p) => p.marca))].sort(),
    [todos],
  );
  const categorias = useMemo(() => {
    const base = dep ? todos.filter((p) => p.departamento === dep) : todos;
    return [...new Set(base.map((p) => p.categoria))].sort();
  }, [todos, dep]);
  const variacoes = useMemo(() => {
    const set = new Set<string>();
    todos.forEach((p) =>
      p.variacoes.filter((v) => v.disponivel).forEach((v) => set.add(v.rotulo)),
    );
    return [...set];
  }, [todos]);
  const precoTeto = useMemo(
    () => Math.ceil(Math.max(100, ...todos.map((p) => p.preco)) / 50) * 50,
    [todos],
  );

  const filtrados = useMemo(() => {
    let lista = [...todos];
    const q = termoBusca?.trim().toLowerCase();
    if (q) {
      lista = lista.filter(
        (p) =>
          p.nome.toLowerCase().includes(q) ||
          p.marca.toLowerCase().includes(q) ||
          p.categoria.toLowerCase().includes(q) ||
          p.descricao.toLowerCase().includes(q),
      );
    }
    if (dep) lista = lista.filter((p) => p.departamento === dep);
    if (categoria) lista = lista.filter((p) => p.categoria === categoria);
    if (marca) lista = lista.filter((p) => p.marca === marca);
    if (precoMax > 0) lista = lista.filter((p) => p.preco <= precoMax);
    if (variacao)
      lista = lista.filter((p) =>
        p.variacoes.some((v) => v.disponivel && v.rotulo === variacao),
      );
    if (soDisponiveis)
      lista = lista.filter((p) => p.variacoes.some((v) => v.disponivel));

    switch (ordem) {
      case "menor":
        lista.sort((a, b) => a.preco - b.preco);
        break;
      case "maior":
        lista.sort((a, b) => b.preco - a.preco);
        break;
      case "novidades":
        lista.sort((a, b) => Number(b.novo) - Number(a.novo));
        break;
      default:
        lista.sort(
          (a, b) => Number(b.destaque ?? 0) - Number(a.destaque ?? 0),
        );
    }
    return lista;
  }, [todos, termoBusca, dep, categoria, marca, precoMax, variacao, soDisponiveis, ordem]);

  function limpar() {
    if (!departamentoFixo) setDep("");
    setCategoria("");
    setMarca("");
    setPrecoMax(0);
    setVariacao("");
    setSoDisponiveis(false);
  }

  const Filtros = (
    <div className="space-y-5">
      {!departamentoFixo && (
        <div>
          <label className="label-base">Departamento</label>
          <select
            value={dep}
            onChange={(e) => {
              setDep(e.target.value as DepartamentoId | "");
              setCategoria("");
            }}
            className="input-base"
          >
            <option value="">Todos</option>
            {departamentos.map((d) => (
              <option key={d.id} value={d.id}>
                {d.nome}
              </option>
            ))}
          </select>
        </div>
      )}
      <div>
        <label className="label-base">Categoria</label>
        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          className="input-base"
        >
          <option value="">Todas</option>
          {categorias.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="label-base">Marca</label>
        <select
          value={marca}
          onChange={(e) => setMarca(e.target.value)}
          className="input-base"
        >
          <option value="">Todas as marcas</option>
          {marcas.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="label-base">
          Preço até: {precoMax > 0 ? `R$ ${precoMax}` : "sem limite"}
        </label>
        <input
          type="range"
          min={0}
          max={precoTeto}
          step={50}
          value={precoMax}
          onChange={(e) => setPrecoMax(Number(e.target.value))}
          className="w-full accent-glacial"
        />
      </div>
      <div>
        <label className="label-base">Tamanho / Variação</label>
        <div className="flex flex-wrap gap-1.5">
          {variacoes.map((v) => (
            <button
              key={v}
              onClick={() => setVariacao(variacao === v ? "" : v)}
              className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                variacao === v
                  ? "border-preto bg-preto text-white"
                  : "border-borda text-grafite hover:border-preto"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
      <label className="flex items-center gap-2 text-sm text-grafite">
        <input
          type="checkbox"
          checked={soDisponiveis}
          onChange={(e) => setSoDisponiveis(e.target.checked)}
          className="h-4 w-4 accent-glacial"
        />
        Somente disponíveis
      </label>
      <button onClick={limpar} className="btn-contorno w-full">
        Limpar filtros
      </button>
    </div>
  );

  return (
    <div className="container-base py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-preto">
            {titulo ?? "Catálogo"}
          </h1>
          <p className="text-sm text-gray-500">
            {filtrados.length} produto{filtrados.length !== 1 ? "s" : ""}
            {termoBusca ? ` para "${termoBusca}"` : ""}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFiltrosAbertos(true)}
            className="btn-contorno lg:hidden"
          >
            <SlidersHorizontal size={16} /> Filtros
          </button>
          <select
            value={ordem}
            onChange={(e) => setOrdem(e.target.value as Ordem)}
            className="input-base w-auto"
            aria-label="Ordenar"
          >
            <option value="relevancia">Relevância</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
            <option value="novidades">Novidades</option>
          </select>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar desktop */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-40 rounded-xl border border-borda bg-white p-5">
            <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-wide text-preto">
              Filtros
            </h2>
            {Filtros}
          </div>
        </aside>

        {/* Grade */}
        <div className="min-w-0 flex-1">
          {filtrados.length === 0 ? (
            <div className="rounded-xl border border-dashed border-borda py-20 text-center text-gray-500">
              Nenhum produto encontrado com esses filtros.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {filtrados.map((p) => (
                <ProductCard key={p.id} produto={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Drawer de filtros mobile */}
      {filtrosAbertos && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setFiltrosAbertos(false)}
          />
          <div className="absolute left-0 top-0 h-full w-80 max-w-[85vw] overflow-y-auto bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display font-bold text-preto">Filtros</h2>
              <button onClick={() => setFiltrosAbertos(false)} aria-label="Fechar">
                <X size={22} />
              </button>
            </div>
            {Filtros}
          </div>
        </div>
      )}
    </div>
  );
}
