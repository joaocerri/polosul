"use client";

import { useState } from "react";
import { Lock } from "lucide-react";
import { storeConfig } from "@/config/store.config";
import Logo from "@/components/Logo";

export default function AdminLogin({ onOk }: { onOk: () => void }) {
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState(false);

  function entrar(e: React.FormEvent) {
    e.preventDefault();
    if (senha === storeConfig.admin.senha) {
      sessionStorage.setItem("polosul:admin", "1");
      onOk();
    } else {
      setErro(true);
    }
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <form
        onSubmit={entrar}
        className="w-full max-w-sm rounded-2xl border border-borda bg-white p-7 shadow-sm"
      >
        <div className="mb-5 flex flex-col items-center gap-3 text-center">
          <Logo />
          <div className="flex items-center gap-2 text-grafite">
            <Lock size={16} /> Área administrativa
          </div>
        </div>
        <label className="label-base">Senha</label>
        <input
          type="password"
          value={senha}
          onChange={(e) => {
            setSenha(e.target.value);
            setErro(false);
          }}
          className="input-base"
          placeholder="Digite a senha"
          autoFocus
        />
        {erro && <p className="mt-2 text-sm text-alerta">Senha incorreta.</p>}
        <button type="submit" className="btn-primario mt-4 w-full">
          Entrar
        </button>
        <p className="mt-3 text-center text-xs text-gray-400">
          Demonstração — senha padrão em{" "}
          <code>src/config/store.config.ts</code>
        </p>
      </form>
    </div>
  );
}
