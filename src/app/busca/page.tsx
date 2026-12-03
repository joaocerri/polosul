import type { Metadata } from "next";
import { Suspense } from "react";
import BuscaConteudo from "./BuscaConteudo";
import WhatsAppFab from "@/components/WhatsAppFab";

export const metadata: Metadata = {
  title: "Busca",
  robots: { index: false, follow: true },
};

export default function BuscaPage() {
  return (
    <>
      <Suspense
        fallback={<div className="container-base py-16 text-gray-500">Carregando…</div>}
      >
        <BuscaConteudo />
      </Suspense>
      <WhatsAppFab />
    </>
  );
}
