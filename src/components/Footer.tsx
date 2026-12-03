import Link from "next/link";
import {
  Instagram,
  Facebook,
  MapPin,
  Phone,
  Clock,
  MessageCircle,
} from "lucide-react";
import Logo from "./Logo";
import { storeConfig, WHATSAPP_URL } from "@/config/store.config";
import { departamentos } from "@/data/departamentos";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-borda bg-gelo">
      <div className="container-base grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo withText={false} />
          <p className="mt-4 max-w-xs text-sm text-grafite">
            {storeConfig.segmento} no bairro {storeConfig.endereco.bairro}, em{" "}
            {storeConfig.endereco.cidade} - {storeConfig.endereco.estado}.
          </p>
          <div className="mt-4 flex gap-3">
            <a
              href={storeConfig.redes.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-borda bg-white p-2 text-preto transition hover:border-glacial hover:text-glacial"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href={storeConfig.redes.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-borda bg-white p-2 text-preto transition hover:border-glacial hover:text-glacial"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-preto">
            Departamentos
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {departamentos.map((d) => (
              <li key={d.id}>
                <Link
                  href={`/categoria/${d.id}`}
                  className="text-grafite transition hover:text-glacial"
                >
                  {d.nome}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-preto">
            Contato
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-grafite">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-glacial" />
              {storeConfig.endereco.completo}
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-glacial" />
              {storeConfig.contato.telefoneFixo}
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle size={16} className="shrink-0 text-zap" />
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-glacial"
              >
                WhatsApp {storeConfig.contato.whatsappExibicao}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-preto">
            Horários
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-grafite">
            {storeConfig.horarios.map((h) => (
              <li key={h.dias} className="flex items-start gap-2">
                <Clock size={16} className="mt-0.5 shrink-0 text-glacial" />
                <span>
                  <span className="block font-medium text-preto">{h.dias}</span>
                  {h.abre} às {h.fecha}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-borda">
        <div className="container-base flex flex-col items-center justify-between gap-2 py-5 text-xs text-gray-500 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {storeConfig.nome} — Todos os direitos
            reservados.
          </span>
          <span className="text-gray-400">
            Catálogo online — pedidos pelo WhatsApp
          </span>
        </div>
      </div>
    </footer>
  );
}
