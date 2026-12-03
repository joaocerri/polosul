import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle, MapPin } from "lucide-react";
import { WHATSAPP_URL, storeConfig } from "@/config/store.config";
import { asset } from "@/lib/asset";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-preto text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #0066CC55, transparent 45%), radial-gradient(circle at 85% 30%, #0EA5E944, transparent 40%)",
        }}
      />
      <div className="container-base relative grid gap-8 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div>
          <Image
            src={asset("/logo-branco.png")}
            alt="Logo Polo Sul"
            width={120}
            height={120}
            className="mb-5 h-20 w-20 object-contain"
            priority
          />
          <span className="badge border border-white/20 bg-white/10 text-white">
            <MapPin size={13} className="mr-1" /> Santa Cruz · Rio Claro - SP
          </span>
          <h1 className="mt-4 font-serif text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Moda masculina, feminina e infantil,{" "}
            <span className="italic text-glacialClaro">calçados e acessórios</span>.
          </h1>
          <p className="mt-4 max-w-md text-base text-white/80">
            A {storeConfig.nome} é uma loja multimarcas tradicional no bairro
            Santa Cruz. Monte seu pedido pelo catálogo online e finalize direto
            no WhatsApp — retire na loja ou receba por entrega.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-preto transition hover:bg-gelo"
            >
              Explorar catálogo <ArrowRight size={16} />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-zap"
            >
              <MessageCircle size={18} /> Falar no WhatsApp
            </a>
          </div>
        </div>

        <div className="relative hidden md:block">
          <div className="grid grid-cols-2 gap-3">
            {["moda", "calcado", "infantil", "acessorio"].map((s, i) => (
              <div
                key={s}
                className={`overflow-hidden rounded-2xl border border-white/10 ${
                  i % 2 === 0 ? "mt-6" : ""
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://picsum.photos/seed/polosul-hero-${s}/400/500`}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
