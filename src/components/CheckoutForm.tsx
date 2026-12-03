"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import {
  MessageCircle,
  Store,
  Truck,
  ShoppingBag,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatarPreco, gerarCodigoPedido } from "@/lib/format";
import { montarMensagemPedido } from "@/lib/whatsapp";
import { buscarCep, formatarCep, soDigitos } from "@/lib/viacep";
import { storeConfig } from "@/config/store.config";
import type {
  DadosCheckout,
  FormaPagamento,
  Modalidade,
} from "@/lib/types";

const pagamentos: FormaPagamento[] = [
  "PIX",
  "Cartão de Crédito",
  "Cartão de Débito",
  "Dinheiro",
];

export default function CheckoutForm() {
  const { itens, subtotal, limpar } = useCart();

  const [nome, setNome] = useState("");
  const [modalidade, setModalidade] = useState<Modalidade>("retirada");
  const [cep, setCep] = useState("");
  const [rua, setRua] = useState("");
  const [numero, setNumero] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [uf, setUf] = useState("");
  const [complemento, setComplemento] = useState("");
  const [cepStatus, setCepStatus] = useState<
    "idle" | "buscando" | "ok" | "erro"
  >("idle");
  const [formaPagamento, setFormaPagamento] = useState<FormaPagamento>("PIX");
  const [trocoPara, setTrocoPara] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [erros, setErros] = useState<Record<string, string>>({});
  const numeroRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  async function onCepChange(valor: string) {
    const fmt = formatarCep(valor);
    setCep(fmt);
    setErros((e) => ({ ...e, cep: "" }));
    const digitos = soDigitos(fmt);
    if (digitos.length !== 8) {
      setCepStatus("idle");
      return;
    }
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setCepStatus("buscando");
    const end = await buscarCep(digitos, ctrl.signal);
    if (ctrl.signal.aborted) return;
    if (!end) {
      setCepStatus("erro");
      return;
    }
    setRua(end.rua);
    setBairro(end.bairro);
    setCidade(end.cidade);
    setUf(end.estado);
    setCepStatus("ok");
    // Com o endereço preenchido, leva o foco direto ao número.
    numeroRef.current?.focus();
  }

  function validar(): boolean {
    const e: Record<string, string> = {};
    if (!nome.trim()) e.nome = "Informe seu nome completo.";
    if (modalidade === "entrega") {
      if (!cep.trim()) e.cep = "Informe o CEP.";
      if (!rua.trim()) e.rua = "Informe a rua.";
      if (!numero.trim()) e.numero = "Informe o número.";
      if (!bairro.trim()) e.bairro = "Informe o bairro.";
    }
    if (formaPagamento === "Dinheiro" && !trocoPara.trim())
      e.troco = "Informe o valor para troco (ou escreva 'não precisa').";
    setErros(e);
    return Object.keys(e).length === 0;
  }

  function enviar() {
    if (itens.length === 0) return;
    if (!validar()) return;

    const dados: DadosCheckout = {
      nome: nome.trim(),
      modalidade,
      cep: cep.trim() || undefined,
      rua: rua.trim() || undefined,
      numero: numero.trim() || undefined,
      bairro: bairro.trim() || undefined,
      cidade: cidade.trim() || undefined,
      uf: uf.trim() || undefined,
      complemento: complemento.trim() || undefined,
      formaPagamento,
      trocoPara: formaPagamento === "Dinheiro" ? trocoPara.trim() : undefined,
      observacoes: observacoes.trim() || undefined,
    };

    const codigo = gerarCodigoPedido();
    const { link } = montarMensagemPedido(itens, dados, codigo);
    window.open(link, "_blank", "noopener,noreferrer");
    limpar();
  }

  if (itens.length === 0) {
    return (
      <div className="container-base flex flex-col items-center justify-center gap-4 py-24 text-center">
        <ShoppingBag size={48} className="text-borda" />
        <h1 className="font-display text-xl font-bold text-preto">
          Seu carrinho está vazio
        </h1>
        <p className="text-sm text-gray-500">
          Adicione produtos antes de finalizar o pedido.
        </p>
        <Link href="/catalogo" className="btn-primario">
          Ir para o catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="container-base py-8">
      <h1 className="font-display text-2xl font-extrabold text-preto">
        Finalizar pedido
      </h1>
      <p className="mt-1 text-sm text-gray-500">
        Sem pagamento online: você envia o pedido pelo WhatsApp e combina tudo
        com a loja.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* Formulário */}
        <div className="space-y-6">
          <section className="rounded-xl border border-borda bg-white p-5">
            <h2 className="font-display font-bold text-preto">Seus dados</h2>
            <div className="mt-4">
              <label className="label-base">Nome completo *</label>
              <input
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="input-base"
                placeholder="Ex: Maria Silva"
              />
              {erros.nome && <p className="mt-1 text-xs text-alerta">{erros.nome}</p>}
            </div>
          </section>

          <section className="rounded-xl border border-borda bg-white p-5">
            <h2 className="font-display font-bold text-preto">Entrega ou retirada</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                onClick={() => setModalidade("retirada")}
                className={`flex items-center gap-2 rounded-lg border p-3 text-sm font-medium transition ${
                  modalidade === "retirada"
                    ? "border-preto bg-preto text-white"
                    : "border-borda text-grafite hover:border-preto"
                }`}
              >
                <Store size={18} /> Retirar na loja
              </button>
              <button
                onClick={() => setModalidade("entrega")}
                className={`flex items-center gap-2 rounded-lg border p-3 text-sm font-medium transition ${
                  modalidade === "entrega"
                    ? "border-preto bg-preto text-white"
                    : "border-borda text-grafite hover:border-preto"
                }`}
              >
                <Truck size={18} /> Entrega
              </button>
            </div>

            {modalidade === "retirada" ? (
              <p className="mt-3 rounded-lg bg-gelo px-3 py-2 text-xs text-grafite">
                Retirada em {storeConfig.endereco.completo}
              </p>
            ) : (
              <div className="mt-4 grid grid-cols-6 gap-3">
                <div className="col-span-6 sm:col-span-3">
                  <label className="label-base">CEP *</label>
                  <div className="relative">
                    <input
                      value={cep}
                      inputMode="numeric"
                      autoComplete="postal-code"
                      onChange={(e) => onCepChange(e.target.value)}
                      className="input-base pr-10"
                      placeholder="13500-000"
                      maxLength={9}
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2">
                      {cepStatus === "buscando" && (
                        <Loader2 size={16} className="animate-spin text-glacial" />
                      )}
                      {cepStatus === "ok" && (
                        <CheckCircle2 size={16} className="text-zap" />
                      )}
                    </span>
                  </div>
                  {erros.cep && (
                    <p className="mt-1 text-xs text-alerta">{erros.cep}</p>
                  )}
                  {cepStatus === "erro" && (
                    <p className="mt-1 text-xs text-alerta">
                      CEP não encontrado. Preencha o endereço manualmente.
                    </p>
                  )}
                  {cepStatus === "ok" && (
                    <p className="mt-1 text-xs text-zap">
                      Endereço preenchido pelo CEP.
                    </p>
                  )}
                </div>
                <div className="col-span-3 sm:col-span-3">
                  <label className="label-base">Número *</label>
                  <input
                    ref={numeroRef}
                    value={numero}
                    inputMode="numeric"
                    onChange={(e) => setNumero(e.target.value)}
                    className="input-base"
                    placeholder="1537"
                  />
                  {erros.numero && (
                    <p className="mt-1 text-xs text-alerta">{erros.numero}</p>
                  )}
                </div>
                <div className="col-span-6">
                  <label className="label-base">Rua *</label>
                  <input
                    value={rua}
                    autoComplete="address-line1"
                    onChange={(e) => setRua(e.target.value)}
                    className="input-base"
                    placeholder="Rua, avenida..."
                  />
                  {erros.rua && (
                    <p className="mt-1 text-xs text-alerta">{erros.rua}</p>
                  )}
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <label className="label-base">Bairro *</label>
                  <input
                    value={bairro}
                    onChange={(e) => setBairro(e.target.value)}
                    className="input-base"
                  />
                  {erros.bairro && (
                    <p className="mt-1 text-xs text-alerta">{erros.bairro}</p>
                  )}
                </div>
                <div className="col-span-4 sm:col-span-2">
                  <label className="label-base">Cidade</label>
                  <input
                    value={cidade}
                    onChange={(e) => setCidade(e.target.value)}
                    className="input-base"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="label-base">UF</label>
                  <input
                    value={uf}
                    maxLength={2}
                    onChange={(e) => setUf(e.target.value.toUpperCase())}
                    className="input-base uppercase"
                  />
                </div>
                <div className="col-span-6">
                  <label className="label-base">Complemento</label>
                  <input
                    value={complemento}
                    onChange={(e) => setComplemento(e.target.value)}
                    className="input-base"
                    placeholder="Apto, bloco, ponto de referência"
                  />
                </div>
              </div>
            )}
          </section>

          <section className="rounded-xl border border-borda bg-white p-5">
            <h2 className="font-display font-bold text-preto">Forma de pagamento</h2>
            <p className="text-xs text-gray-500">
              Informativo — a equipe separa e prepara o pedido conforme sua escolha.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {pagamentos.map((p) => (
                <button
                  key={p}
                  onClick={() => setFormaPagamento(p)}
                  className={`rounded-lg border p-3 text-sm font-medium transition ${
                    formaPagamento === p
                      ? "border-glacial bg-glacial/5 text-glacial"
                      : "border-borda text-grafite hover:border-preto"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            {formaPagamento === "Dinheiro" && (
              <div className="mt-4">
                <label className="label-base">Precisa de troco para quanto? *</label>
                <input
                  value={trocoPara}
                  onChange={(e) => setTrocoPara(e.target.value)}
                  className="input-base"
                  placeholder="Ex: R$ 200,00 ou 'não precisa'"
                />
                {erros.troco && (
                  <p className="mt-1 text-xs text-alerta">{erros.troco}</p>
                )}
              </div>
            )}
          </section>

          <section className="rounded-xl border border-borda bg-white p-5">
            <h2 className="font-display font-bold text-preto">
              Observações do pedido
            </h2>
            <textarea
              value={observacoes}
              onChange={(e) => setObservacoes(e.target.value)}
              rows={3}
              className="input-base mt-3 resize-none"
              placeholder="Algo que a loja precise saber?"
            />
          </section>
        </div>

        {/* Resumo */}
        <aside>
          <div className="sticky top-40 rounded-xl border border-borda bg-white p-5">
            <h2 className="font-display font-bold text-preto">Resumo do pedido</h2>
            <ul className="mt-4 divide-y divide-borda">
              {itens.map((item) => (
                <li
                  key={`${item.produtoId}-${item.variacaoId}`}
                  className="flex gap-3 py-3"
                >
                  <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded-md bg-gelo">
                    <Image
                      src={item.imagem}
                      alt={item.nome}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-preto">
                      {item.quantidade}x {item.nome}
                    </p>
                    <p className="text-xs text-gray-500">{item.variacaoRotulo}</p>
                    {item.observacao && (
                      <p className="text-xs italic text-gray-400">
                        Obs: {item.observacao}
                      </p>
                    )}
                  </div>
                  <span className="text-sm font-semibold text-preto">
                    {formatarPreco(item.preco * item.quantidade)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-1 border-t border-borda pt-4 text-sm">
              <div className="flex justify-between text-grafite">
                <span>Subtotal</span>
                <span>{formatarPreco(subtotal)}</span>
              </div>
              <div className="flex justify-between text-grafite">
                <span>Entrega</span>
                <span>
                  {modalidade === "entrega" ? "A combinar" : "Retirada"}
                </span>
              </div>
              <div className="flex justify-between pt-1 font-display text-lg font-extrabold text-preto">
                <span>Total estimado</span>
                <span>{formatarPreco(subtotal)}</span>
              </div>
            </div>

            <button onClick={enviar} className="btn-zap mt-5 w-full">
              <MessageCircle size={18} /> Enviar Pedido pelo WhatsApp
            </button>
            <p className="mt-2 text-center text-xs text-gray-400">
              Você será levado ao WhatsApp {storeConfig.contato.whatsappExibicao}{" "}
              com o pedido pronto.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
