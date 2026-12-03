import Link from "next/link";
import Image from "next/image";
import { storeConfig } from "@/config/store.config";
import { asset } from "@/lib/asset";

/**
 * Logo oficial da Polo Sul.
 * variant="preto" (padrão): para fundos claros (header, footer).
 * variant="branco": para fundos escuros (hero).
 */
export default function Logo({
  variant = "preto",
  withText = true,
}: {
  variant?: "preto" | "branco";
  withText?: boolean;
}) {
  const src = asset(
    variant === "branco" ? "/logo-branco.png" : "/logo-preto.png",
  );
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5"
      aria-label={storeConfig.nome}
    >
      <Image
        src={src}
        alt={`Logo ${storeConfig.nome}`}
        width={48}
        height={48}
        className="h-11 w-11 object-contain"
        priority
      />
      {withText && (
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            variant === "branco" ? "text-white" : "text-preto"
          }`}
        >
          Polo<span className="text-glacial">Sul</span>
        </span>
      )}
    </Link>
  );
}
