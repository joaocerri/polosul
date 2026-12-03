"use client";

import { useState } from "react";
import { ArrowLeft, Save } from "lucide-react";
import type { DepartamentoId, Produto, Variacao } from "@/lib/types";
import { departamentos } from "@/data/departamentos";

interface Props {
  produto: Produto | null;
  onSalvar: (p: Produto) => void;
  onCancelar: () => void;
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function ProdutoForm({ produto, onSalvar, onCancelar }: Props) {
  const [nome, setNome] = useState(produto?.nome ?? "");
  const [marca, setMarca] = useState(produto?.marca ?? "");
  const [departamento, setDepartamento] = useState<DepartamentoId>(
    produto?.departamento ?? "masculino",
  );
  const [categoria, setCategoria] = useState(produto?.categoria ?? "");
  const [descricao, setDescricao] = useState(produto?.descricao ?? "");
  const [preco, setPreco] = useState(String(produto?.preco ?? ""));
  const [precoDe, setPrecoDe] = useState(String(produto?.precoDe ?? ""));
  const [imagens, setImagens] = useState(
    (produto?.imagens ?? ["https://picsum.photos/seed/novo/800/1000"]).join(", "),
  );
  const [variacaoRotulo, setVariacaoRotulo] = useState(
    produto?.variacaoRotulo ?? "Tamanho",
  );
  const [variacoesTxt, setVariacoesTxt] = useState(
    (produto?.variacoes ?? [{ id: "U", rotulo: "Único", disponivel: true }])
      .map((v) => v.rotulo)
      .join(", "),
  );
  const [guiaTamanho, setGuiaTamanho] = useState(produto?.guiaTamanho ?? "");
  const [ativo, setAtivo] = useState(produto?.ativo ?? true);
  const [novo, setNovo] = useState(produto?.novo ?? false);
  const [destaque, setDestaque] = useState(produto?.destaque ?? false);

  const dep = departamentos.find((d) => d.id === departamento)!;

  function salvar(e: React.FormEvent) {
    e.preventDefault();
    const variacoes: Variacao[] = variacoesTxt
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((rotulo) => ({ id: slugify(rotulo) || rotulo, rotulo, disponivel: true }));

    const item: Produto = {
      id: produto?.id ?? `p${Date.now()}`,
      slug: produto?.slug ?? slugify(nome),
      nome: nome.trim(),
      marca: marca.trim(),
      departamento,
      categoria: categoria.trim() || dep.categorias[0],
      descricao: descricao.trim(),
      preco: Number(preco) || 0,
      precoDe: precoDe ? Number(precoDe) : undefined,
      imagens: imagens
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      variacaoRotulo,
      variacoes,
      guiaTamanho: guiaTamanho.trim() || undefined,
      ativo,
      novo,
      destaque,
    };
    onSalvar(item);
  }

  return (
    <div className="container-base py-8">
      <button onClick={onCancelar} className="btn-contorno mb-5">
        <ArrowLeft size={16} /> Voltar
      </button>
      <h1 className="font-display text-2xl font-extrabold text-preto">
        {produto ? "Editar produto" : "Novo produto"}
      </h1>

      <form onSubmit={salvar} className="mt-6 grid max-w-3xl gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label-base">Nome *</label>
            <input
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="input-base"
            />
          </div>
          <div>
            <label className="label-base">Marca *</label>
            <input
              required
              value={marca}
              onChange={(e) => setMarca(e.target.value)}
              className="input-base"
            />
          </div>
          <div>
            <label className="label-base">Departamento *</label>
            <select
              value={departamento}
              onChange={(e) => setDepartamento(e.target.value as DepartamentoId)}
              className="input-base"
            >
              {departamentos.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.nome}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-base">Categoria</label>
            <input
              list="categorias"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className="input-base"
              placeholder={dep.categorias[0]}
            />
            <datalist id="categorias">
              {dep.categorias.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </div>
          <div>
            <label className="label-base">Preço (R$) *</label>
            <input
              required
              type="number"
              step="0.01"
              value={preco}
              onChange={(e) => setPreco(e.target.value)}
              className="input-base"
            />
          </div>
          <div>
            <label className="label-base">Preço "De" (opcional)</label>
            <input
              type="number"
              step="0.01"
              value={precoDe}
              onChange={(e) => setPrecoDe(e.target.value)}
              className="input-base"
            />
          </div>
        </div>

        <div>
          <label className="label-base">Descrição</label>
          <textarea
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            rows={3}
            className="input-base resize-none"
          />
        </div>

        <div>
          <label className="label-base">Imagens (URLs separadas por vírgula)</label>
          <input
            value={imagens}
            onChange={(e) => setImagens(e.target.value)}
            className="input-base"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label-base">Rótulo da variação</label>
            <input
              value={variacaoRotulo}
              onChange={(e) => setVariacaoRotulo(e.target.value)}
              className="input-base"
              placeholder="Tamanho, Numeração, Cor"
            />
          </div>
          <div>
            <label className="label-base">Variações (separadas por vírgula)</label>
            <input
              value={variacoesTxt}
              onChange={(e) => setVariacoesTxt(e.target.value)}
              className="input-base"
              placeholder="P, M, G, GG"
            />
          </div>
        </div>

        <div>
          <label className="label-base">Guia de tamanho (opcional)</label>
          <input
            value={guiaTamanho}
            onChange={(e) => setGuiaTamanho(e.target.value)}
            className="input-base"
          />
        </div>

        <div className="flex flex-wrap gap-5">
          <label className="flex items-center gap-2 text-sm text-grafite">
            <input
              type="checkbox"
              checked={ativo}
              onChange={(e) => setAtivo(e.target.checked)}
              className="h-4 w-4 accent-glacial"
            />
            Ativo
          </label>
          <label className="flex items-center gap-2 text-sm text-grafite">
            <input
              type="checkbox"
              checked={novo}
              onChange={(e) => setNovo(e.target.checked)}
              className="h-4 w-4 accent-glacial"
            />
            Marcar como "Novo"
          </label>
          <label className="flex items-center gap-2 text-sm text-grafite">
            <input
              type="checkbox"
              checked={destaque}
              onChange={(e) => setDestaque(e.target.checked)}
              className="h-4 w-4 accent-glacial"
            />
            Destaque na home
          </label>
        </div>

        <div className="flex gap-3">
          <button type="submit" className="btn-primario">
            <Save size={16} /> Salvar produto
          </button>
          <button type="button" onClick={onCancelar} className="btn-contorno">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
