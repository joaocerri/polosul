"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ItemCarrinho } from "@/lib/types";

const STORAGE_KEY = "polosul:carrinho";

interface CartContextValue {
  itens: ItemCarrinho[];
  aberto: boolean;
  totalItens: number;
  subtotal: number;
  abrir: () => void;
  fechar: () => void;
  adicionar: (item: ItemCarrinho) => void;
  remover: (produtoId: string, variacaoId: string) => void;
  alterarQuantidade: (
    produtoId: string,
    variacaoId: string,
    delta: number,
  ) => void;
  alterarObservacao: (
    produtoId: string,
    variacaoId: string,
    obs: string,
  ) => void;
  limpar: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function mesmaLinha(a: ItemCarrinho, produtoId: string, variacaoId: string) {
  return a.produtoId === produtoId && a.variacaoId === variacaoId;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [itens, setItens] = useState<ItemCarrinho[]>([]);
  const [aberto, setAberto] = useState(false);
  const [hidratado, setHidratado] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItens(JSON.parse(raw));
    } catch {
      /* ignora */
    }
    setHidratado(true);
  }, []);

  useEffect(() => {
    if (!hidratado) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(itens));
  }, [itens, hidratado]);

  const adicionar = useCallback((item: ItemCarrinho) => {
    setItens((prev) => {
      const idx = prev.findIndex((p) =>
        mesmaLinha(p, item.produtoId, item.variacaoId),
      );
      if (idx >= 0) {
        const copia = [...prev];
        copia[idx] = {
          ...copia[idx],
          quantidade: copia[idx].quantidade + item.quantidade,
          observacao: item.observacao || copia[idx].observacao,
        };
        return copia;
      }
      return [...prev, item];
    });
    setAberto(true);
  }, []);

  const remover = useCallback((produtoId: string, variacaoId: string) => {
    setItens((prev) =>
      prev.filter((p) => !mesmaLinha(p, produtoId, variacaoId)),
    );
  }, []);

  const alterarQuantidade = useCallback(
    (produtoId: string, variacaoId: string, delta: number) => {
      setItens((prev) =>
        prev
          .map((p) =>
            mesmaLinha(p, produtoId, variacaoId)
              ? { ...p, quantidade: Math.max(0, p.quantidade + delta) }
              : p,
          )
          .filter((p) => p.quantidade > 0),
      );
    },
    [],
  );

  const alterarObservacao = useCallback(
    (produtoId: string, variacaoId: string, obs: string) => {
      setItens((prev) =>
        prev.map((p) =>
          mesmaLinha(p, produtoId, variacaoId) ? { ...p, observacao: obs } : p,
        ),
      );
    },
    [],
  );

  const limpar = useCallback(() => setItens([]), []);

  const totalItens = useMemo(
    () => itens.reduce((s, i) => s + i.quantidade, 0),
    [itens],
  );
  const subtotal = useMemo(
    () => itens.reduce((s, i) => s + i.preco * i.quantidade, 0),
    [itens],
  );

  const value: CartContextValue = {
    itens,
    aberto,
    totalItens,
    subtotal,
    abrir: () => setAberto(true),
    fechar: () => setAberto(false),
    adicionar,
    remover,
    alterarQuantidade,
    alterarObservacao,
    limpar,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve ser usado dentro de CartProvider");
  return ctx;
}
