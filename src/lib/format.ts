export function formatarPreco(valor: number): string {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function gerarCodigoPedido(): string {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `#PS-${n}`;
}

export function descontoPercentual(precoDe: number, preco: number): number {
  if (!precoDe || precoDe <= preco) return 0;
  return Math.round(((precoDe - preco) / precoDe) * 100);
}
