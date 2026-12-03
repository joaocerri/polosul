import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogGrid from "@/components/CatalogGrid";
import WhatsAppFab from "@/components/WhatsAppFab";
import { departamentos, nomeDepartamento } from "@/data/departamentos";
import type { DepartamentoId } from "@/lib/types";
import { storeConfig } from "@/config/store.config";

export function generateStaticParams() {
  return departamentos.map((d) => ({ dep: d.id }));
}

export function generateMetadata({
  params,
}: {
  params: { dep: string };
}): Metadata {
  const d = departamentos.find((x) => x.id === params.dep);
  if (!d) return { title: "Departamento" };
  return {
    title: `${d.nome}`,
    description: `${d.nome} na ${storeConfig.nome}, loja multimarcas em Rio Claro - SP. ${d.categorias.join(", ")}. Monte seu pedido e finalize pelo WhatsApp.`,
    alternates: { canonical: `/categoria/${d.id}` },
  };
}

export default function CategoriaPage({ params }: { params: { dep: string } }) {
  const d = departamentos.find((x) => x.id === params.dep);
  if (!d) notFound();

  return (
    <>
      <CatalogGrid
        departamentoFixo={params.dep as DepartamentoId}
        titulo={nomeDepartamento(params.dep)}
      />
      <WhatsAppFab />
    </>
  );
}
