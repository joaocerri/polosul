"use client";

import { useSearchParams } from "next/navigation";
import CatalogGrid from "@/components/CatalogGrid";

export default function BuscaConteudo() {
  const params = useSearchParams();
  const q = params.get("q") ?? "";
  return <CatalogGrid termoBusca={q} titulo={`Resultados da busca`} />;
}
