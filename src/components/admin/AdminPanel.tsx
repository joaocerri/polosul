"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  RotateCcw,
  LogOut,
  Package,
} from "lucide-react";
import AdminLogin from "./AdminLogin";
import ProdutoForm from "./ProdutoForm";
import {
  carregarProdutos,
  salvarProdutos,
  resetarProdutos,
} from "@/lib/produtos-store";
import type { Produto } from "@/lib/types";
import { formatarPreco } from "@/lib/format";
import { nomeDepartamento } from "@/data/departamentos";
import { storeConfig } from "@/config/store.config";

export default function AdminPanel() {
  const [logado, setLogado] = useState(false);
  const [carregado, setCarregado] = useState(false);
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [editando, setEditando] = useState<Produto | null>(null);
  const [novo, setNovo] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("polosul:admin") === "1") setLogado(true);
    setProdutos(carregarProdutos());
    setCarregado(true);
  }, []);

  function persistir(lista: Produto[]) {
    setProdutos(lista);
    salvarProdutos(lista);
  }

  function toggleAtivo(id: string) {
    persistir(
      produtos.map((p) => (p.id === id ? { ...p, ativo: !p.ativo } : p)),
    );
  }

  function excluir(id: string) {
    if (!confirm("Excluir este produto?")) return;
    persistir(produtos.filter((p) => p.id !== id));
  }

  function salvar(produto: Produto) {
    const existe = produtos.some((p) => p.id === produto.id);
    persistir(
      existe
        ? produtos.map((p) => (p.id === produto.id ? produto : p))
        : [produto, ...produtos],
    );
    setEditando(null);
    setNovo(false);
  }

  function restaurarSeed() {
    if (!confirm("Restaurar catálogo inicial? As edições locais serão perdidas."))
      return;
    resetarProdutos();
    setProdutos(carregarProdutos());
  }

  function sair() {
    sessionStorage.removeItem("polosul:admin");
    setLogado(false);
  }

  if (!carregado) return null;
  if (!logado) return <AdminLogin onOk={() => setLogado(true)} />;

  if (novo || editando) {
    return (
      <ProdutoForm
        produto={editando}
        onSalvar={salvar}
        onCancelar={() => {
          setEditando(null);
          setNovo(false);
        }}
      />
    );
  }

  const ativos = produtos.filter((p) => p.ativo).length;

  return (
    <div className="container-base py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-preto">
            Painel administrativo
          </h1>
          <p className="text-sm text-gray-500">
            {storeConfig.nome} · {produtos.length} produtos ({ativos} ativos)
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/" className="btn-contorno">
            Ver loja
          </Link>
          <button onClick={restaurarSeed} className="btn-contorno">
            <RotateCcw size={16} /> Restaurar catálogo
          </button>
          <button onClick={sair} className="btn-contorno">
            <LogOut size={16} /> Sair
          </button>
          <button onClick={() => setNovo(true)} className="btn-primario">
            <Plus size={16} /> Novo produto
          </button>
        </div>
      </div>

      <div className="mt-4 rounded-lg bg-gelo px-4 py-3 text-xs text-grafite">
        As alterações ficam salvas neste navegador (localStorage) para
        demonstração. Para produção, conecte um banco de dados ou CMS no lugar de{" "}
        <code>src/lib/produtos-store.ts</code>.
      </div>

      <div className="mt-6 overflow-x-auto rounded-xl border border-borda">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-gelo text-xs uppercase tracking-wide text-gray-500">
            <tr>
              <th className="px-4 py-3">Produto</th>
              <th className="px-4 py-3">Departamento</th>
              <th className="px-4 py-3">Marca</th>
              <th className="px-4 py-3">Preço</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borda">
            {produtos.map((p) => (
              <tr key={p.id} className="hover:bg-gelo/60">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gelo text-gray-400">
                      <Package size={16} />
                    </div>
                    <span className="font-medium text-preto">{p.nome}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-grafite">
                  {nomeDepartamento(p.departamento)}
                </td>
                <td className="px-4 py-3 text-grafite">{p.marca}</td>
                <td className="px-4 py-3 font-semibold text-preto">
                  {formatarPreco(p.preco)}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`badge ${
                      p.ativo
                        ? "bg-glacial/10 text-glacial"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {p.ativo ? "Ativo" : "Inativo"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <button
                      onClick={() => toggleAtivo(p.id)}
                      className="rounded-md p-2 text-grafite hover:bg-gelo"
                      title={p.ativo ? "Desativar" : "Ativar"}
                    >
                      {p.ativo ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                    <button
                      onClick={() => setEditando(p)}
                      className="rounded-md p-2 text-grafite hover:bg-gelo"
                      title="Editar"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => excluir(p.id)}
                      className="rounded-md p-2 text-alerta hover:bg-alerta/10"
                      title="Excluir"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
