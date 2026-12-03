import Link from "next/link";
import { departamentos } from "@/data/departamentos";

export default function DepartamentosDestaque() {
  return (
    <section className="container-base py-12">
      <h2 className="font-serif text-3xl font-bold tracking-tight text-preto">
        Navegue por departamento
      </h2>
      <p className="mt-2 text-sm text-muted">
        Encontre rápido o que procura entre as cinco linhas da loja.
      </p>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
        {departamentos.map((d) => (
          <Link
            key={d.id}
            href={`/categoria/${d.id}`}
            className="group relative overflow-hidden rounded-xl border border-borda"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://picsum.photos/seed/polosul-dep-${d.id}/400/400`}
              alt={d.nome}
              className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <span className="absolute bottom-3 left-3 font-display text-lg font-bold text-white">
              {d.nome}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
