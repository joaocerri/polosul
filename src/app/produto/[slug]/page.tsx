import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import WhatsAppFab from "@/components/WhatsAppFab";
import JsonLd from "@/components/JsonLd";
import { produtosSeed } from "@/data/produtos";
import { jsonLdProduto } from "@/lib/seo";
import { formatarPreco } from "@/lib/format";

export function generateStaticParams() {
  return produtosSeed.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const p = produtosSeed.find((x) => x.slug === params.slug);
  if (!p) return { title: "Produto não encontrado" };
  const desc = `${p.nome} — ${p.marca}. ${formatarPreco(p.preco)}. ${p.descricao}`;
  return {
    title: p.nome,
    description: desc.slice(0, 160),
    alternates: { canonical: `/produto/${p.slug}` },
    openGraph: {
      title: p.nome,
      description: desc.slice(0, 160),
      images: [{ url: p.imagens[0], width: 800, height: 1000 }],
      type: "website",
    },
  };
}

export default function ProdutoPage({ params }: { params: { slug: string } }) {
  const produto = produtosSeed.find((p) => p.slug === params.slug && p.ativo);
  if (!produto) notFound();

  return (
    <>
      <JsonLd data={jsonLdProduto(produto)} />
      <ProductDetail produto={produto} />
      <WhatsAppFab />
    </>
  );
}
