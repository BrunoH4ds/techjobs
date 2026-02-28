"use client";

import { useState } from "react";

type Mode = "login" | "register";
type TipoConta = "usuario" | "empresa";

interface AuthFormProps {
  mode: Mode;
}

export default function AuthForm({ mode }: AuthFormProps) {
  const [tipo, setTipo] = useState<TipoConta>("usuario");

  const isRegister = mode === "register";

  return (
    <form className="w-full space-y-4">
      {/* Seletor de tipo só no cadastro */}
      {isRegister && (
        <div className="flex gap-3 mb-4">
          <button
            type="button"
            onClick={() => setTipo("usuario")}
            className={`
              flex-1 py-2 rounded-lg font-semibold transition
              ${
                tipo === "usuario"
                  ? "bg-primary text-black"
                  : "border border-border hover:bg-accent hover:text-black cursor-pointer"
              }
            `}
          >
            Usuário
          </button>

          <button
            type="button"
            onClick={() => setTipo("empresa")}
            className={`
              flex-1 py-2 rounded-lg font-semibold transition
              ${
                tipo === "empresa"
                  ? "bg-primary text-black"
                  : "border border-border hover:bg-accent hover:text-black cursor-pointer"
              }
            `}
          >
            Empresa
          </button>
        </div>
      )}

      {/* Email */}
      <input
        type="email"
        placeholder="Email"
        className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-border focus:outline-none focus:border-primary"
        required
      />

      {/* Senha */}
      <input
        type="password"
        placeholder="Senha"
        className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-border focus:outline-none focus:border-primary"
        required
      />

      {/* Campos extras para empresa no cadastro */}
      {isRegister && tipo === "empresa" && (
        <>
          <input
            type="text"
            placeholder="Nome da empresa"
            className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-border focus:outline-none focus:border-primary"
            required
          />

          <input
            type="text"
            placeholder="CNPJ"
            className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-border focus:outline-none focus:border-primary"
            required
          />

          <input
            type="text"
            placeholder="Localização"
            className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-border focus:outline-none focus:border-primary"
            required
          />

          <input
            type="text"
            placeholder="Ramo da empresa"
            className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-border focus:outline-none focus:border-primary"
            required
          />
        </>
      )}

      {/* Botão */}
      <button
        type="submit"
        className="
          w-full mt-4
          bg-primary text-black
          py-3 rounded-lg
          font-semibold
          hover:bg-primary-hover
          transition-colors
          cursor-pointer
        "
      >
        {isRegister ? "Criar conta" : "Entrar"}
      </button>
    </form>
  );
}
