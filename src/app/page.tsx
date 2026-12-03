import Hero from "@/components/Hero";
import DepartamentosDestaque from "@/components/DepartamentosDestaque";
import ProdutosDestaque from "@/components/ProdutosDestaque";
import Faq from "@/components/Faq";
import WhatsAppFab from "@/components/WhatsAppFab";
import JsonLd from "@/components/JsonLd";
import { jsonLdLoja, jsonLdFaq } from "@/lib/seo";
import { storeConfig } from "@/config/store.config";

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLdLoja()} />
      <JsonLd data={jsonLdFaq()} />
      <Hero />

      {/* Bloco "Answer-First" para SEO/GEO */}
      <section className="container-base py-10">
        <article className="rounded-2xl border border-borda bg-white p-6 md:p-8">
          <h2 className="font-serif text-2xl font-bold tracking-tight text-preto">
            Sobre a {storeConfig.nome}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-grafite">
            A <strong>{storeConfig.nome}</strong> é uma loja multimarcas
            tradicional de moda masculina, feminina e infantil, além de calçados
            e acessórios, localizada na{" "}
            <strong>{storeConfig.endereco.completo}</strong>. O catálogo online
            permite buscar produtos, filtrar por departamento, categoria, marca e
            tamanho, montar o carrinho e finalizar o pedido direto pelo WhatsApp{" "}
            <strong>{storeConfig.contato.whatsappExibicao}</strong> — com opção de
            retirada na loja ou entrega em Rio Claro e região. Atendimento de
            segunda a sexta, das 9h às 18h, e sábado, das 9h às 15h.
          </p>
        </article>
      </section>

      <DepartamentosDestaque />
      <ProdutosDestaque />
      <Faq />
      <WhatsAppFab />
    </>
  );
}
