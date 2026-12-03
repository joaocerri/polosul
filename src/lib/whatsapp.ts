import { storeConfig } from "@/config/store.config";
import type { DadosCheckout, ItemCarrinho } from "@/lib/types";
import { formatarPreco } from "@/lib/format";

/**
 * Monta a mensagem formatada do pedido e devolve o link wa.me pronto.
 */
export function montarMensagemPedido(
  itens: ItemCarrinho[],
  dados: DadosCheckout,
  codigo: string,
): { texto: string; link: string } {
  const subtotal = itens.reduce((s, i) => s + i.preco * i.quantidade, 0);

  const modalidadeTexto =
    dados.modalidade === "retirada"
      ? "Retirar na Loja - Santa Cruz"
      : "Entrega (Delivery)";

  const linhas: string[] = [];
  linhas.push("*NOVO PEDIDO - POLO SUL (RIO CLARO)* 🛍️");
  linhas.push(`*Código:* ${codigo}`);
  linhas.push("");
  linhas.push(`*Cliente:* ${dados.nome}`);
  linhas.push(`*Modalidade:* ${modalidadeTexto}`);

  if (dados.modalidade === "entrega") {
    const cidadeUf = [dados.cidade, dados.uf].filter(Boolean).join(" - ");
    const endereco = [
      dados.rua,
      dados.numero ? `Nº ${dados.numero}` : "",
      dados.bairro,
      cidadeUf,
      dados.complemento ? `(${dados.complemento})` : "",
      dados.cep ? `CEP ${dados.cep}` : "",
    ]
      .filter(Boolean)
      .join(", ");
    linhas.push(`*Endereço:* ${endereco}`);
  }

  linhas.push("");
  linhas.push("*ITENS DO PEDIDO:*");
  for (const item of itens) {
    linhas.push(
      `▪ ${item.quantidade}x ${item.nome} (${item.variacaoRotulo}) - ${formatarPreco(
        item.preco * item.quantidade,
      )}`,
    );
    if (item.observacao && item.observacao.trim()) {
      linhas.push(`   _Obs: ${item.observacao.trim()}_`);
    }
  }

  linhas.push("");
  linhas.push(`*Subtotal:* ${formatarPreco(subtotal)}`);
  linhas.push(
    `*Entrega:* ${
      dados.modalidade === "entrega" ? "A combinar" : "Retirada na Loja"
    }`,
  );
  linhas.push(`*Total Estimado:* ${formatarPreco(subtotal)}`);
  linhas.push("");

  let pagamento = dados.formaPagamento as string;
  if (dados.formaPagamento === "Dinheiro" && dados.trocoPara) {
    pagamento = `Dinheiro (Troco para ${dados.trocoPara})`;
  }
  linhas.push(`*Forma de Pagamento:* ${pagamento}`);
  linhas.push(
    `*Observações:* ${dados.observacoes?.trim() || "Nenhuma"}`,
  );
  linhas.push("");
  linhas.push("_Pedido gerado pelo Catálogo Online Polo Sul._");

  const texto = linhas.join("\n");
  const link = `https://wa.me/${storeConfig.contato.whatsapp}?text=${encodeURIComponent(
    texto,
  )}`;

  return { texto, link };
}
