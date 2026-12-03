import type { Metadata } from "next";
import CatalogGrid from "@/components/CatalogGrid";
import WhatsAppFab from "@/components/WhatsAppFab";

export const metadata: Metadata = {
  title: "Catálogo completo",
  description:
    "Explore o catálogo completo da Polo Sul: moda masculina, feminina e infantil, calçados e acessórios. Filtre por departamento, marca, tamanho e preço.",
  alternates: { canonical: "/catalogo" },
};

export default function CatalogoPage() {
  return (
    <>
      <CatalogGrid titulo="Catálogo completo" />
      <WhatsAppFab />
    </>
  );
}
