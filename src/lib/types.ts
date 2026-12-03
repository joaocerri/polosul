export type DepartamentoId =
  | "masculino"
  | "feminino"
  | "infantil"
  | "calcados"
  | "acessorios";

export interface Departamento {
  id: DepartamentoId;
  nome: string;
  categorias: string[];
}

export interface Variacao {
  id: string;
  rotulo: string; // ex: "P", "M", "40", "Único"
  disponivel: boolean;
}

export interface Produto {
  id: string;
  slug: string;
  nome: string;
  marca: string;
  departamento: DepartamentoId;
  categoria: string;
  descricao: string;
  preco: number; // preço de venda (Por)
  precoDe?: number; // preço anterior (De) para ofertas
  imagens: string[];
  variacaoRotulo: string; // "Tamanho", "Numeração", "Cor"
  variacoes: Variacao[];
  guiaTamanho?: string;
  ativo: boolean;
  novo?: boolean;
  destaque?: boolean;
}

export interface ItemCarrinho {
  produtoId: string;
  slug: string;
  nome: string;
  marca: string;
  preco: number;
  imagem: string;
  variacaoId: string;
  variacaoRotulo: string;
  quantidade: number;
  observacao?: string;
}

export type Modalidade = "retirada" | "entrega";
export type FormaPagamento =
  | "PIX"
  | "Cartão de Crédito"
  | "Cartão de Débito"
  | "Dinheiro";

export interface DadosCheckout {
  nome: string;
  modalidade: Modalidade;
  cep?: string;
  rua?: string;
  numero?: string;
  bairro?: string;
  cidade?: string;
  uf?: string;
  complemento?: string;
  formaPagamento: FormaPagamento;
  trocoPara?: string;
  observacoes?: string;
}
