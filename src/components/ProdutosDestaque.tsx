import ProductCard from "./ProductCard";
import { produtosSeed } from "@/data/produtos";

export default function ProdutosDestaque() {
  const ativos = produtosSeed.filter((p) => p.ativo);
  const destaques = ativos.filter((p) => p.destaque || p.novo).slice(0, 8);
  const produtos = destaques.length ? destaques : ativos.slice(0, 8);

  if (produtos.length === 0) return null;

  return (
    <section className="bg-gelo">
      <div className="container-base py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-preto">
              Destaques da semana
            </h2>
            <p className="mt-2 text-sm text-muted">
              Seleção de novidades e ofertas das cinco linhas da Polo Sul.
            </p>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {produtos.map((p) => (
            <ProductCard key={p.id} produto={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
