import type { Departamento } from "@/lib/types";

export const departamentos: Departamento[] = [
  {
    id: "masculino",
    nome: "Masculino",
    categorias: ["Camisas", "Camisetas", "Calças", "Bermudas", "Jaquetas"],
  },
  {
    id: "feminino",
    nome: "Feminino",
    categorias: ["Blusas", "Vestidos", "Calças", "Saias", "Casacos"],
  },
  {
    id: "infantil",
    nome: "Infantil",
    categorias: ["Conjuntos", "Camisetas", "Vestidos", "Macacões", "Shorts"],
  },
  {
    id: "calcados",
    nome: "Calçados",
    categorias: ["Tênis", "Sapatos", "Sandálias", "Botas", "Chinelos"],
  },
  {
    id: "acessorios",
    nome: "Acessórios",
    categorias: ["Bolsas", "Cintos", "Bonés", "Carteiras", "Óculos"],
  },
];

export function nomeDepartamento(id: string): string {
  return departamentos.find((d) => d.id === id)?.nome ?? id;
}
