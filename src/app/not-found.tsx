import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-base flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <span className="font-display text-6xl font-extrabold text-preto">404</span>
      <h1 className="font-display text-xl font-bold text-grafite">
        Página não encontrada
      </h1>
      <p className="max-w-sm text-sm text-gray-500">
        O endereço que você procurou não existe ou o produto saiu do catálogo.
      </p>
      <div className="flex gap-3">
        <Link href="/" className="btn-contorno">
          Página inicial
        </Link>
        <Link href="/catalogo" className="btn-primario">
          Ver catálogo
        </Link>
      </div>
    </div>
  );
}
