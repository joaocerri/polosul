export interface EnderecoViaCep {
  rua: string;
  bairro: string;
  cidade: string;
  estado: string;
}

export function soDigitos(cep: string): string {
  return cep.replace(/\D/g, "");
}

export function formatarCep(cep: string): string {
  const d = soDigitos(cep).slice(0, 8);
  if (d.length <= 5) return d;
  return `${d.slice(0, 5)}-${d.slice(5)}`;
}

/**
 * Consulta o ViaCEP (https://viacep.com.br). Retorna null se o CEP for
 * inválido, não existir ou a rede falhar — o cliente ainda pode digitar à mão.
 */
export async function buscarCep(
  cep: string,
  signal?: AbortSignal,
): Promise<EnderecoViaCep | null> {
  const d = soDigitos(cep);
  if (d.length !== 8) return null;
  try {
    const resp = await fetch(`https://viacep.com.br/ws/${d}/json/`, { signal });
    if (!resp.ok) return null;
    const json = await resp.json();
    if (json.erro) return null;
    return {
      rua: json.logradouro ?? "",
      bairro: json.bairro ?? "",
      cidade: json.localidade ?? "",
      estado: json.uf ?? "",
    };
  } catch {
    return null;
  }
}
