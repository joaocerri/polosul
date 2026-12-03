"use client";

import Link from "next/link";
import { useState } from "react";
import { Instagram, Facebook, MapPin, ShoppingBag, Menu, X } from "lucide-react";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import { useCart } from "@/context/CartContext";
import { storeConfig } from "@/config/store.config";
import { departamentos } from "@/data/departamentos";

export default function Header() {
  const { totalItens, abrir } = useCart();
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-borda bg-white/95 backdrop-blur">
      {/* Barra superior */}
      <div className="hidden border-b border-borda bg-gelo text-xs text-grafite md:block">
        <div className="container-base flex items-center justify-between py-1.5">
          <span className="flex items-center gap-1.5">
            <MapPin size={13} className="text-glacial" />
            {storeConfig.endereco.completo}
          </span>
          <div className="flex items-center gap-4">
            <a
              href={storeConfig.redes.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-glacial"
            >
              <Instagram size={14} /> {storeConfig.redes.instagram.handle}
            </a>
            <a
              href={storeConfig.redes.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-glacial"
            >
              <Facebook size={14} /> Facebook
            </a>
          </div>
        </div>
      </div>

      {/* Linha principal */}
      <div className="container-base flex items-center gap-4 py-3">
        <button
          onClick={() => setMenuAberto((v) => !v)}
          className="rounded-lg p-2 text-preto hover:bg-gelo md:hidden"
          aria-label="Abrir menu"
        >
          {menuAberto ? <X size={22} /> : <Menu size={22} />}
        </button>

        <Logo withText={false} />

        <div className="hidden flex-1 md:block">
          <SearchBar />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/contato"
            className="hidden rounded-lg p-2 text-preto hover:bg-gelo lg:flex"
            aria-label="Contato e localização"
          >
            <MapPin size={22} />
          </Link>
          <button
            onClick={abrir}
            className="relative rounded-lg p-2 text-preto hover:bg-gelo"
            aria-label="Abrir carrinho"
          >
            <ShoppingBag size={22} />
            {totalItens > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-glacial px-1 text-[11px] font-bold text-white">
                {totalItens}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Busca mobile */}
      <div className="container-base pb-3 md:hidden">
        <SearchBar />
      </div>

      {/* Navegação departamentos - desktop */}
      <nav className="hidden border-t border-borda md:block" aria-label="Departamentos">
        <div className="container-base flex items-center gap-1 py-2">
          <Link
            href="/catalogo"
            className="rounded-lg px-3 py-1.5 text-sm font-semibold text-preto hover:bg-gelo"
          >
            Todos
          </Link>
          {departamentos.map((d) => (
            <Link
              key={d.id}
              href={`/categoria/${d.id}`}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-grafite hover:bg-gelo hover:text-preto"
            >
              {d.nome}
            </Link>
          ))}
        </div>
      </nav>

      {/* Navegação mobile */}
      {menuAberto && (
        <nav className="border-t border-borda bg-white md:hidden" aria-label="Menu">
          <div className="container-base flex flex-col py-2">
            <Link
              href="/catalogo"
              onClick={() => setMenuAberto(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-preto hover:bg-gelo"
            >
              Todos os produtos
            </Link>
            {departamentos.map((d) => (
              <Link
                key={d.id}
                href={`/categoria/${d.id}`}
                onClick={() => setMenuAberto(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-grafite hover:bg-gelo"
              >
                {d.nome}
              </Link>
            ))}
            <Link
              href="/contato"
              onClick={() => setMenuAberto(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-grafite hover:bg-gelo"
            >
              Contato e localização
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
