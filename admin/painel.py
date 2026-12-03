#!/usr/bin/env python3
"""
Painel administrativo LOCAL da Polo Sul.

App visual (Tkinter) que edita o catálogo hardcoded do site. A fonte de verdade
é src/data/produtos.json; ao salvar, este painel regrava o JSON. O site lê esse
mesmo arquivo no build. Fluxo: abrir painel -> editar -> Salvar -> git commit/push
-> o GitHub Actions republica.

Requisitos: só Python 3 (Tkinter vem junto). Nada para instalar.

Rodar:
    python admin/painel.py
"""
from __future__ import annotations

import json
import os
import re
import unicodedata
from pathlib import Path

import tkinter as tk
from tkinter import ttk, messagebox

# ---------------------------------------------------------------------------
# Caminhos (relativos à raiz do projeto, independente de onde o script roda)
# ---------------------------------------------------------------------------
RAIZ = Path(__file__).resolve().parent.parent
JSON_PATH = RAIZ / "src" / "data" / "produtos.json"

DEPARTAMENTOS = {
    "masculino": ["Camisas", "Camisetas", "Calças", "Bermudas", "Jaquetas"],
    "feminino": ["Blusas", "Vestidos", "Calças", "Saias", "Casacos"],
    "infantil": ["Conjuntos", "Camisetas", "Vestidos", "Macacões", "Shorts"],
    "calcados": ["Tênis", "Sapatos", "Sandálias", "Botas", "Chinelos"],
    "acessorios": ["Bolsas", "Cintos", "Bonés", "Carteiras", "Óculos"],
}
NOME_DEP = {
    "masculino": "Masculino",
    "feminino": "Feminino",
    "infantil": "Infantil",
    "calcados": "Calçados",
    "acessorios": "Acessórios",
}


def slugify(texto: str) -> str:
    texto = unicodedata.normalize("NFKD", texto)
    texto = texto.encode("ascii", "ignore").decode("ascii").lower()
    texto = re.sub(r"[^a-z0-9]+", "-", texto).strip("-")
    return texto


def carregar() -> list[dict]:
    if not JSON_PATH.exists():
        return []
    with open(JSON_PATH, encoding="utf-8") as f:
        return json.load(f)


def salvar(produtos: list[dict]) -> None:
    JSON_PATH.parent.mkdir(parents=True, exist_ok=True)
    with open(JSON_PATH, "w", encoding="utf-8") as f:
        json.dump(produtos, f, ensure_ascii=False, indent=2)
        f.write("\n")


# ---------------------------------------------------------------------------
# Paleta (coerente com o site: P&B + azul glacial)
# ---------------------------------------------------------------------------
C_FUNDO = "#0A0A0A"
C_CARD = "#1F1F1F"
C_TEXTO = "#FFFFFF"
C_MUTE = "#9CA3AF"
C_AZUL = "#0EA5E9"
C_BORDA = "#374151"


class Painel(tk.Tk):
    def __init__(self) -> None:
        super().__init__()
        self.title("Polo Sul — Painel do Catálogo (local)")
        self.geometry("1040x640")
        self.configure(bg=C_FUNDO)
        self.minsize(900, 560)

        self.produtos: list[dict] = carregar()
        self.sel_idx: int | None = None

        self._estilo()
        self._layout()
        self._preencher_lista()

    # --- estilo ttk ---------------------------------------------------------
    def _estilo(self) -> None:
        s = ttk.Style(self)
        s.theme_use("clam")
        s.configure("TFrame", background=C_FUNDO)
        s.configure("Card.TFrame", background=C_CARD)
        s.configure(
            "TLabel", background=C_FUNDO, foreground=C_TEXTO, font=("Segoe UI", 10)
        )
        s.configure(
            "Card.TLabel", background=C_CARD, foreground=C_TEXTO, font=("Segoe UI", 10)
        )
        s.configure(
            "Mute.TLabel", background=C_CARD, foreground=C_MUTE, font=("Segoe UI", 9)
        )
        s.configure(
            "Titulo.TLabel",
            background=C_FUNDO,
            foreground=C_TEXTO,
            font=("Segoe UI Semibold", 16),
        )
        s.configure(
            "TButton", font=("Segoe UI", 10), padding=6, background=C_CARD,
            foreground=C_TEXTO, borderwidth=0,
        )
        s.map("TButton", background=[("active", C_BORDA)])
        s.configure(
            "Azul.TButton", background=C_AZUL, foreground="#06283d",
            font=("Segoe UI Semibold", 10),
        )
        s.map("Azul.TButton", background=[("active", "#38bdf8")])
        s.configure(
            "Treeview", background=C_CARD, fieldbackground=C_CARD,
            foreground=C_TEXTO, rowheight=28, borderwidth=0,
        )
        s.configure(
            "Treeview.Heading", background="#111827", foreground=C_MUTE,
            font=("Segoe UI Semibold", 9),
        )
        s.map("Treeview", background=[("selected", C_AZUL)],
              foreground=[("selected", "#06283d")])
        s.configure("TEntry", fieldbackground="#111827", foreground=C_TEXTO)
        s.configure("TCombobox", fieldbackground="#111827", foreground=C_TEXTO)

    # --- layout -------------------------------------------------------------
    def _layout(self) -> None:
        topo = ttk.Frame(self)
        topo.pack(fill="x", padx=16, pady=(14, 8))
        ttk.Label(topo, text="Catálogo Polo Sul", style="Titulo.TLabel").pack(
            side="left"
        )
        self.lbl_total = ttk.Label(topo, text="", style="TLabel")
        self.lbl_total.pack(side="left", padx=12)
        ttk.Button(topo, text="＋ Novo produto", style="Azul.TButton",
                   command=self.novo).pack(side="right")
        ttk.Button(topo, text="💾 Salvar no código", command=self.salvar_tudo).pack(
            side="right", padx=8
        )

        corpo = ttk.Frame(self)
        corpo.pack(fill="both", expand=True, padx=16, pady=8)

        # lista à esquerda
        esq = ttk.Frame(corpo)
        esq.pack(side="left", fill="both", expand=True)
        cols = ("nome", "dep", "marca", "preco", "ativo")
        self.tree = ttk.Treeview(esq, columns=cols, show="headings")
        for c, txt, w in [
            ("nome", "Produto", 230), ("dep", "Depto", 90),
            ("marca", "Marca", 110), ("preco", "Preço", 80),
            ("ativo", "Ativo", 60),
        ]:
            self.tree.heading(c, text=txt)
            self.tree.column(c, width=w, anchor="w")
        self.tree.pack(side="left", fill="both", expand=True)
        sb = ttk.Scrollbar(esq, orient="vertical", command=self.tree.yview)
        sb.pack(side="left", fill="y")
        self.tree.configure(yscrollcommand=sb.set)
        self.tree.bind("<<TreeviewSelect>>", self._ao_selecionar)

        acoes = ttk.Frame(esq)
        acoes.pack(side="bottom", fill="x", pady=6)
        ttk.Button(acoes, text="Ativar/Desativar",
                   command=self.toggle_ativo).pack(side="left")
        ttk.Button(acoes, text="Excluir", command=self.excluir).pack(
            side="left", padx=6
        )

        # formulário à direita
        self.form = ttk.Frame(corpo, style="Card.TFrame")
        self.form.pack(side="right", fill="both", padx=(14, 0))
        self.form.configure(width=420)
        self._montar_form()

    def _campo(self, parent, label, row, largura=46):
        ttk.Label(parent, text=label, style="Mute.TLabel").grid(
            row=row, column=0, sticky="w", padx=12, pady=(8, 0), columnspan=2
        )
        var = tk.StringVar()
        ent = ttk.Entry(parent, textvariable=var, width=largura)
        ent.grid(row=row + 1, column=0, sticky="we", padx=12, columnspan=2)
        return var

    def _montar_form(self) -> None:
        f = self.form
        for w in f.winfo_children():
            w.destroy()
        f.columnconfigure(0, weight=1)

        ttk.Label(f, text="Dados do produto", style="Card.TLabel",
                  font=("Segoe UI Semibold", 12)).grid(
            row=0, column=0, sticky="w", padx=12, pady=(12, 2), columnspan=2
        )

        self.v_nome = self._campo(f, "Nome *", 1)
        self.v_marca = self._campo(f, "Marca *", 3)

        ttk.Label(f, text="Departamento *", style="Mute.TLabel").grid(
            row=5, column=0, sticky="w", padx=12, pady=(8, 0)
        )
        self.v_dep = tk.StringVar(value="masculino")
        self.cb_dep = ttk.Combobox(
            f, textvariable=self.v_dep, values=list(DEPARTAMENTOS.keys()),
            state="readonly", width=22,
        )
        self.cb_dep.grid(row=6, column=0, sticky="w", padx=12)
        self.cb_dep.bind("<<ComboboxSelected>>", self._atualizar_categorias)

        ttk.Label(f, text="Categoria", style="Mute.TLabel").grid(
            row=5, column=1, sticky="w", padx=4, pady=(8, 0)
        )
        self.v_cat = tk.StringVar()
        self.cb_cat = ttk.Combobox(f, textvariable=self.v_cat, width=20)
        self.cb_cat.grid(row=6, column=1, sticky="w", padx=4)

        self.v_preco = self._campo(f, "Preço (R$) *  ex: 149.90", 7, largura=20)
        self.v_precode = self._campo(f, "Preço De (opcional)", 9, largura=20)

        self.v_desc = self._campo(f, "Descrição", 11)
        self.v_imgs = self._campo(f, "Imagens (URLs, vírgula)", 13)
        self.v_vrot = self._campo(f, "Rótulo variação (Tamanho/Numeração/Cor)", 15)
        self.v_vars = self._campo(f, "Variações (vírgula) ex: P, M, G", 17)

        # flags
        linha = ttk.Frame(f, style="Card.TFrame")
        linha.grid(row=19, column=0, sticky="w", padx=12, pady=10, columnspan=2)
        self.v_ativo = tk.BooleanVar(value=True)
        tk.Checkbutton(
            linha, text="Ativo", variable=self.v_ativo, bg=C_CARD, fg=C_TEXTO,
            selectcolor=C_FUNDO, activebackground=C_CARD,
            activeforeground=C_TEXTO,
        ).pack(side="left")

        botoes = ttk.Frame(f, style="Card.TFrame")
        botoes.grid(row=20, column=0, sticky="we", padx=12, pady=(4, 14),
                    columnspan=2)
        ttk.Button(botoes, text="Aplicar", style="Azul.TButton",
                   command=self.aplicar).pack(side="left")
        ttk.Button(botoes, text="Limpar", command=self.limpar_form).pack(
            side="left", padx=6
        )
        self._atualizar_categorias()

    def _atualizar_categorias(self, *_):
        cats = DEPARTAMENTOS.get(self.v_dep.get(), [])
        self.cb_cat["values"] = cats
        if self.v_cat.get() not in cats:
            self.v_cat.set(cats[0] if cats else "")

    # --- dados <-> tela -----------------------------------------------------
    def _preencher_lista(self) -> None:
        self.tree.delete(*self.tree.get_children())
        for i, p in enumerate(self.produtos):
            self.tree.insert(
                "", "end", iid=str(i),
                values=(
                    p.get("nome", ""),
                    NOME_DEP.get(p.get("departamento", ""), p.get("departamento", "")),
                    p.get("marca", ""),
                    f"R$ {p.get('preco', 0):.2f}".replace(".", ","),
                    "sim" if p.get("ativo", True) else "não",
                ),
            )
        self.lbl_total.config(text=f"{len(self.produtos)} produtos")

    def _ao_selecionar(self, *_):
        sel = self.tree.selection()
        if not sel:
            return
        self.sel_idx = int(sel[0])
        p = self.produtos[self.sel_idx]
        self.v_nome.set(p.get("nome", ""))
        self.v_marca.set(p.get("marca", ""))
        self.v_dep.set(p.get("departamento", "masculino"))
        self._atualizar_categorias()
        self.v_cat.set(p.get("categoria", ""))
        self.v_preco.set(f"{p.get('preco', 0):.2f}")
        self.v_precode.set(f"{p['precoDe']:.2f}" if p.get("precoDe") else "")
        self.v_desc.set(p.get("descricao", ""))
        self.v_imgs.set(", ".join(p.get("imagens", [])))
        self.v_vrot.set(p.get("variacaoRotulo", "Tamanho"))
        self.v_vars.set(", ".join(v.get("rotulo", "") for v in p.get("variacoes", [])))
        self.v_ativo.set(bool(p.get("ativo", True)))

    def limpar_form(self) -> None:
        self.sel_idx = None
        self.tree.selection_remove(self.tree.selection())
        for v in (self.v_nome, self.v_marca, self.v_cat, self.v_preco,
                  self.v_precode, self.v_desc, self.v_imgs, self.v_vars):
            v.set("")
        self.v_dep.set("masculino")
        self.v_vrot.set("Tamanho")
        self.v_ativo.set(True)
        self._atualizar_categorias()

    def novo(self) -> None:
        self.limpar_form()
        self.v_nome.set("")

    # --- construir dict a partir do form ------------------------------------
    def _coletar(self) -> dict | None:
        nome = self.v_nome.get().strip()
        marca = self.v_marca.get().strip()
        if not nome or not marca:
            messagebox.showwarning("Campos obrigatórios", "Informe nome e marca.")
            return None
        try:
            preco = float(self.v_preco.get().replace(",", "."))
        except ValueError:
            messagebox.showwarning("Preço inválido", "Use número, ex: 149.90")
            return None
        precode = None
        if self.v_precode.get().strip():
            try:
                precode = float(self.v_precode.get().replace(",", "."))
            except ValueError:
                messagebox.showwarning("Preço De inválido", "Use número ou deixe vazio.")
                return None

        imagens = [u.strip() for u in self.v_imgs.get().split(",") if u.strip()]
        if not imagens:
            imagens = [f"https://picsum.photos/seed/polosul-{slugify(nome)}/800/1000"]

        variacoes = []
        for rot in [v.strip() for v in self.v_vars.get().split(",") if v.strip()]:
            variacoes.append(
                {"id": slugify(rot) or rot, "rotulo": rot, "disponivel": True}
            )
        if not variacoes:
            variacoes = [{"id": "unico", "rotulo": "Único", "disponivel": True}]

        # preserva id/slug existentes ao editar
        pid = (
            self.produtos[self.sel_idx]["id"]
            if self.sel_idx is not None else f"p{int(__import__('time').time())}"
        )
        slug = (
            self.produtos[self.sel_idx].get("slug")
            if self.sel_idx is not None else slugify(nome)
        )

        prod = {
            "id": pid,
            "slug": slug or slugify(nome),
            "nome": nome,
            "marca": marca,
            "departamento": self.v_dep.get(),
            "categoria": self.v_cat.get() or DEPARTAMENTOS[self.v_dep.get()][0],
            "descricao": self.v_desc.get().strip(),
            "preco": round(preco, 2),
            "imagens": imagens,
            "variacaoRotulo": self.v_vrot.get().strip() or "Tamanho",
            "variacoes": variacoes,
            "ativo": bool(self.v_ativo.get()),
        }
        if precode is not None:
            prod["precoDe"] = round(precode, 2)
        return prod

    def aplicar(self) -> None:
        prod = self._coletar()
        if prod is None:
            return
        if self.sel_idx is not None:
            self.produtos[self.sel_idx] = prod
        else:
            self.produtos.insert(0, prod)
        self._preencher_lista()
        self.limpar_form()
        messagebox.showinfo(
            "Aplicado",
            "Produto aplicado na lista.\nClique em 'Salvar no código' para gravar.",
        )

    def toggle_ativo(self) -> None:
        if self.sel_idx is None:
            messagebox.showinfo("Selecione", "Escolha um produto na lista.")
            return
        self.produtos[self.sel_idx]["ativo"] = not self.produtos[self.sel_idx].get(
            "ativo", True
        )
        self._preencher_lista()

    def excluir(self) -> None:
        if self.sel_idx is None:
            messagebox.showinfo("Selecione", "Escolha um produto na lista.")
            return
        p = self.produtos[self.sel_idx]
        if messagebox.askyesno("Excluir", f"Excluir \"{p['nome']}\"?"):
            self.produtos.pop(self.sel_idx)
            self.sel_idx = None
            self._preencher_lista()
            self.limpar_form()

    def salvar_tudo(self) -> None:
        salvar(self.produtos)
        messagebox.showinfo(
            "Salvo",
            f"{len(self.produtos)} produtos gravados em:\n{JSON_PATH}\n\n"
            "Agora faça commit e push para publicar:\n"
            "  git add src/data/produtos.json\n"
            "  git commit -m \"catalogo: atualizar produtos\"\n"
            "  git push",
        )


if __name__ == "__main__":
    if not JSON_PATH.exists():
        print(f"AVISO: {JSON_PATH} não existe ainda. Começando vazio.")
    Painel().mainloop()
