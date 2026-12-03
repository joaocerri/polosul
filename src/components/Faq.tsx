import { storeConfig } from "@/config/store.config";

const perguntas = [
  {
    q: "Como faço um pedido no catálogo?",
    a: `Navegue pelo catálogo, escolha os produtos e tamanhos, adicione ao carrinho e clique em "Enviar Pedido pelo WhatsApp". Seu pedido vai formatado direto para o WhatsApp ${storeConfig.contato.whatsappExibicao}.`,
  },
  {
    q: "Posso retirar na loja ou vocês entregam em Rio Claro?",
    a: `Você escolhe no checkout: retirar na loja, em ${storeConfig.endereco.completo}, ou receber por entrega informando o endereço. O frete é combinado pelo WhatsApp.`,
  },
  {
    q: "Quais formas de pagamento são aceitas?",
    a: `Aceitamos ${storeConfig.pagamentos.join(", ")}. A forma escolhida é informada à equipe para separar e preparar o pedido.`,
  },
  {
    q: "Qual o horário de funcionamento?",
    a: "De segunda a sexta, das 9h às 18h, e aos sábados, das 9h às 15h, no bairro Santa Cruz, em Rio Claro - SP.",
  },
];

export default function Faq() {
  return (
    <section className="container-base py-12">
      <h2 className="font-serif text-3xl font-bold tracking-tight text-preto">
        Perguntas frequentes
      </h2>
      <div className="mt-6 divide-y divide-borda rounded-xl border border-borda">
        {perguntas.map((p) => (
          <details key={p.q} className="group px-5 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-preto">
              {p.q}
              <span className="ml-4 text-glacial transition group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-grafite">{p.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
