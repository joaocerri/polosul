"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatarPreco } from "@/lib/format";

export default function CartDrawer() {
  const router = useRouter();
  const {
    itens,
    aberto,
    fechar,
    subtotal,
    alterarQuantidade,
    remover,
    alterarObservacao,
  } = useCart();

  return (
    <>
      {/* Overlay */}
      <div
        onClick={fechar}
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity ${
          aberto ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${
          aberto ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Carrinho de compras"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between border-b border-borda px-5 py-4">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-preto">
            <ShoppingBag size={20} /> Seu carrinho
          </h2>
          <button
            onClick={fechar}
            className="rounded-lg p-1.5 text-grafite hover:bg-gelo"
            aria-label="Fechar carrinho"
          >
            <X size={22} />
          </button>
        </div>

        {itens.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <ShoppingBag size={48} className="text-borda" />
            <p className="text-sm text-grafite">Seu carrinho está vazio.</p>
            <Link href="/catalogo" onClick={fechar} className="btn-contorno">
              Ver catálogo
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-borda overflow-y-auto px-5">
              {itens.map((item) => (
                <li
                  key={`${item.produtoId}-${item.variacaoId}`}
                  className="flex gap-3 py-4"
                >
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-gelo">
                    <Image
                      src={item.imagem}
                      alt={item.nome}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-preto">
                          {item.nome}
                        </p>
                        <p className="text-xs text-gray-500">
                          {item.marca} · {item.variacaoRotulo}
                        </p>
                      </div>
                      <button
                        onClick={() => remover(item.produtoId, item.variacaoId)}
                        className="text-gray-400 hover:text-alerta"
                        aria-label="Remover item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-lg border border-borda">
                        <button
                          onClick={() =>
                            alterarQuantidade(item.produtoId, item.variacaoId, -1)
                          }
                          className="px-2 py-1 text-grafite hover:text-preto"
                          aria-label="Diminuir"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="min-w-8 text-center text-sm font-medium">
                          {item.quantidade}
                        </span>
                        <button
                          onClick={() =>
                            alterarQuantidade(item.produtoId, item.variacaoId, 1)
                          }
                          className="px-2 py-1 text-grafite hover:text-preto"
                          aria-label="Aumentar"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-preto">
                        {formatarPreco(item.preco * item.quantidade)}
                      </span>
                    </div>

                    <input
                      value={item.observacao ?? ""}
                      onChange={(e) =>
                        alterarObservacao(
                          item.produtoId,
                          item.variacaoId,
                          e.target.value,
                        )
                      }
                      placeholder="Observação (opcional)"
                      className="mt-2 w-full rounded-md border border-borda px-2.5 py-1.5 text-xs outline-none focus:border-glacial"
                    />
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-borda px-5 py-4">
              <div className="rounded-lg bg-gelo px-3 py-2 text-xs text-grafite">
                Retirada na loja ou entrega combinada direto pelo WhatsApp.
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm text-grafite">Subtotal</span>
                <span className="font-display text-xl font-extrabold text-preto">
                  {formatarPreco(subtotal)}
                </span>
              </div>
              <button
                onClick={() => {
                  fechar();
                  router.push("/checkout");
                }}
                className="btn-zap mt-4 w-full"
              >
                <MessageCircle size={18} /> Finalizar pedido
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
