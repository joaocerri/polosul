import { storeConfig } from "@/config/store.config";
import type { Produto } from "@/lib/types";
import { nomeDepartamento } from "@/data/departamentos";

export function jsonLdLoja() {
  const { endereco, contato, horarioSchema, redes, pagamentos } = storeConfig;
  return {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: storeConfig.nome,
    description: storeConfig.descricaoCurta,
    url: storeConfig.url,
    telephone: contato.telefoneFixoE164,
    image: `${storeConfig.url}/og-default.svg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${endereco.rua}, ${endereco.numero}`,
      addressLocality: endereco.cidade,
      addressRegion: endereco.estado,
      postalCode: endereco.cep,
      addressCountry: "BR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: endereco.latitude,
      longitude: endereco.longitude,
    },
    openingHoursSpecification: horarioSchema.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.dias,
      opens: h.abre,
      closes: h.fecha,
    })),
    sameAs: [redes.instagram.url, redes.facebook.url],
    paymentAccepted: pagamentos.join(", "),
    currenciesAccepted: "BRL",
  };
}

export function jsonLdProduto(produto: Produto) {
  const disponivel = produto.variacoes.some((v) => v.disponivel);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: produto.nome,
    description: produto.descricao,
    image: produto.imagens,
    sku: produto.id,
    brand: { "@type": "Brand", name: produto.marca },
    category: `${nomeDepartamento(produto.departamento)} > ${produto.categoria}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "BRL",
      price: produto.preco.toFixed(2),
      availability: disponivel
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `${storeConfig.url}/produto/${produto.slug}`,
      seller: { "@type": "Organization", name: storeConfig.nome },
    },
    additionalProperty: {
      "@type": "PropertyValue",
      name: produto.variacaoRotulo,
      value: produto.variacoes.map((v) => v.rotulo).join(", "),
    },
  };
}

export function jsonLdFaq() {
  const perguntas = [
    {
      q: "Como faço um pedido no catálogo da Polo Sul?",
      a: `Navegue pelo catálogo, escolha os produtos e tamanhos, adicione ao carrinho e clique em "Enviar Pedido pelo WhatsApp". O pedido vai direto para o WhatsApp ${storeConfig.contato.whatsappExibicao} com todos os itens já formatados.`,
    },
    {
      q: "Posso retirar na loja ou vocês entregam em Rio Claro?",
      a: `Sim. No checkout você escolhe entre retirar na loja, em ${storeConfig.endereco.completo}, ou receber por entrega (delivery), informando o endereço. A entrega é combinada pelo WhatsApp.`,
    },
    {
      q: "Quais formas de pagamento a Polo Sul aceita?",
      a: `Aceitamos ${storeConfig.pagamentos.join(", ")}. A forma escolhida no pedido é informada à equipe para separar e preparar a compra.`,
    },
    {
      q: "Qual o horário de funcionamento da Polo Sul?",
      a: `A loja funciona de segunda a sexta, das 9h às 18h, e aos sábados, das 9h às 15h, no bairro Santa Cruz, em Rio Claro - SP.`,
    },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: perguntas.map((p) => ({
      "@type": "Question",
      name: p.q,
      acceptedAnswer: { "@type": "Answer", text: p.a },
    })),
  };
}
