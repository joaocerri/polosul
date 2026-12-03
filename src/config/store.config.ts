/**
 * Arquivo central de configuração da loja Polo Sul.
 * Todos os dados reais ficam aqui. Editar este arquivo (ou usar o /admin)
 * atualiza a loja inteira: SEO, JSON-LD, llms.txt, rodapé, header e checkout.
 */

export interface HorarioDia {
  dias: string; // ex: "Segunda a Sexta"
  abre: string; // "09:00"
  fecha: string; // "18:00"
}

export interface StoreConfig {
  nome: string;
  slogan: string;
  segmento: string;
  descricaoCurta: string;
  url: string; // URL pública (usada em canonical, sitemap, Open Graph)
  endereco: {
    rua: string;
    numero: string;
    bairro: string;
    cidade: string;
    estado: string;
    cep: string;
    completo: string;
    mapsUrl: string;
    latitude: number;
    longitude: number;
  };
  contato: {
    telefoneFixo: string; // formatado para exibição
    telefoneFixoE164: string; // +55...
    whatsapp: string; // somente dígitos, formato wa.me
    whatsappExibicao: string; // (19) 97142-9434
  };
  horarios: HorarioDia[];
  // Para o Schema.org openingHoursSpecification
  horarioSchema: { dias: string[]; abre: string; fecha: string }[];
  redes: {
    instagram: { handle: string; url: string };
    facebook: { handle: string; url: string };
  };
  pagamentos: string[];
  admin: {
    senha: string; // senha simples do painel /admin (demonstração)
  };
}

export const storeConfig: StoreConfig = {
  nome: "Polo Sul",
  slogan: "Moda masculina, feminina e infantil, calçados e acessórios.",
  segmento:
    "Loja multimarcas tradicional de moda masculina, feminina e infantil, calçados e acessórios",
  descricaoCurta:
    "Loja multimarcas tradicional no bairro Santa Cruz, em Rio Claro - SP. Monte seu pedido no catálogo online e finalize direto pelo WhatsApp.",
  // URL pública. No GitHub Pages fica em https://<usuario>.github.io/<repo>.
  // Troque para um domínio próprio se configurar um em Settings > Pages.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://joaocerri.github.io/polosul",
  endereco: {
    rua: "Rua 8",
    numero: "1537",
    bairro: "Santa Cruz",
    cidade: "Rio Claro",
    estado: "SP",
    cep: "13500-210",
    completo: "Rua 8, 1537 - Santa Cruz, Rio Claro - SP, CEP 13500-210",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rua+8,+1537+-+Santa+Cruz,+Rio+Claro+-+SP,+13500-210",
    latitude: -22.4149,
    longitude: -47.5651,
  },
  contato: {
    telefoneFixo: "(19) 3534-6168",
    telefoneFixoE164: "+55-19-3534-6168",
    whatsapp: "5519971429434",
    whatsappExibicao: "(19) 97142-9434",
  },
  horarios: [
    { dias: "Segunda a Sexta", abre: "09:00", fecha: "18:00" },
    { dias: "Sábado", abre: "09:00", fecha: "15:00" },
  ],
  horarioSchema: [
    {
      dias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      abre: "09:00",
      fecha: "18:00",
    },
    { dias: ["Saturday"], abre: "09:00", fecha: "15:00" },
  ],
  redes: {
    instagram: {
      handle: "@vemprapolosul",
      url: "https://www.instagram.com/vemprapolosul/",
    },
    facebook: {
      handle: "/vemprapolosul",
      url: "https://www.facebook.com/vemprapolosul/",
    },
  },
  pagamentos: ["PIX", "Cartão de Crédito", "Cartão de Débito", "Dinheiro"],
  admin: {
    senha: "polosul2024",
  },
};

export const WHATSAPP_URL = `https://wa.me/${storeConfig.contato.whatsapp}`;
