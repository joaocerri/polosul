import type { Metadata } from "next";
import { MapPin, Phone, Clock, MessageCircle, Instagram, Facebook } from "lucide-react";
import { storeConfig, WHATSAPP_URL } from "@/config/store.config";
import JsonLd from "@/components/JsonLd";
import { jsonLdLoja } from "@/lib/seo";
import WhatsAppFab from "@/components/WhatsAppFab";

export const metadata: Metadata = {
  title: "Contato e localização",
  description: `Fale com a Polo Sul em Rio Claro - SP. Endereço: ${storeConfig.endereco.completo}. WhatsApp ${storeConfig.contato.whatsappExibicao}.`,
  alternates: { canonical: "/contato" },
};

export default function ContatoPage() {
  return (
    <>
      <JsonLd data={jsonLdLoja()} />
      <div className="container-base py-10">
        <h1 className="font-display text-2xl font-extrabold text-preto">
          Contato e localização
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-grafite">
          A {storeConfig.nome} fica no bairro {storeConfig.endereco.bairro}, em{" "}
          {storeConfig.endereco.cidade} - {storeConfig.endereco.estado}. Venha nos
          visitar ou monte seu pedido pelo catálogo online.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-borda bg-white p-4">
              <MapPin className="mt-0.5 text-glacial" size={20} />
              <div>
                <p className="font-semibold text-preto">Endereço</p>
                <p className="text-sm text-grafite">{storeConfig.endereco.completo}</p>
                <a
                  href={storeConfig.endereco.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm text-glacial hover:underline"
                >
                  Ver no mapa
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-borda bg-white p-4">
              <Phone className="mt-0.5 text-glacial" size={20} />
              <div>
                <p className="font-semibold text-preto">Telefone</p>
                <p className="text-sm text-grafite">{storeConfig.contato.telefoneFixo}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-borda bg-white p-4">
              <MessageCircle className="mt-0.5 text-zap" size={20} />
              <div>
                <p className="font-semibold text-preto">WhatsApp</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-glacial hover:underline"
                >
                  {storeConfig.contato.whatsappExibicao}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-borda bg-white p-4">
              <Clock className="mt-0.5 text-glacial" size={20} />
              <div>
                <p className="font-semibold text-preto">Horário de funcionamento</p>
                {storeConfig.horarios.map((h) => (
                  <p key={h.dias} className="text-sm text-grafite">
                    {h.dias}: {h.abre} às {h.fecha}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <a
                href={storeConfig.redes.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-contorno flex-1"
              >
                <Instagram size={18} /> {storeConfig.redes.instagram.handle}
              </a>
              <a
                href={storeConfig.redes.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-contorno flex-1"
              >
                <Facebook size={18} /> Facebook
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-borda">
            <iframe
              title="Mapa da loja Polo Sul"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                storeConfig.endereco.completo,
              )}&output=embed`}
              className="h-full min-h-[360px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
      <WhatsAppFab />
    </>
  );
}
