"use client";

import { useState, useRef, useEffect } from "react";
import { IconFilter, IconCheck } from "@tabler/icons-react";

const filtrosDisponiveis = [
  "Front-end",
  "Back-end",
  "Fullstack",
  "Júnior",
  "Pleno",
  "Sênior",
  "Remoto",
];

interface Props {
  filtrosAtivos: string[];
  setFiltrosAtivos: (filtros: string[]) => void;
}

export default function FiltroMenu({
  filtrosAtivos,
  setFiltrosAtivos,
}: Props) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  /* Fecha ao clicar fora */
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setAberto(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function toggleFiltro(filtro: string) {
    if (filtrosAtivos.includes(filtro)) {
      setFiltrosAtivos(filtrosAtivos.filter((f) => f !== filtro));
    } else {
      setFiltrosAtivos([...filtrosAtivos, filtro]);
    }
  }

  function limparFiltros() {
    setFiltrosAtivos([]);
  }

  return (
    <div ref={ref} className="relative">
      {/* Botão */}
      <button
        onClick={() => setAberto((prev) => !prev)}
        className="
          w-full flex items-center gap-2
          px-5 py-3 rounded-lg
          bg-secondary
          border border-border
          text-foreground
          hover:bg-primary hover:text-black
          transition-colors
          cursor-pointer
        "
      >
        <IconFilter size={18} />
        Filtros
        {filtrosAtivos.length > 0 && (
          <span className="ml-1 text-xs bg-black/20 px-2 py-0.5 rounded-full">
            {filtrosAtivos.length}
          </span>
        )}
      </button>

      {/* Menu */}
      {aberto && (
        <div
          className="
            absolute mt-3 w-64 sm:w-96
            bg-secondary
            border border-border
            rounded-xl
            shadow-xl
            p-3
            z-50
          "
        >
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3 space-y-1">
            {filtrosDisponiveis.map((filtro) => {
              const ativo = filtrosAtivos.includes(filtro);

              return (
                <li key={filtro}>
                  <button
                    onClick={() => toggleFiltro(filtro)}
                    className={`
                      w-full flex items-center justify-between
                      px-4 py-2 rounded-md text-sm
                      transition-colors
                      cursor-pointer
                      ${
                        ativo
                          ? "bg-primary text-black"
                          : "text-foreground hover:bg-accent hover:text-black"
                      }
                    `}
                  >
                    {filtro}
                    {ativo && <IconCheck size={16} />}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Limpar */}
          {filtrosAtivos.length > 0 && (
            <button
              onClick={limparFiltros}
              className="
                mt-3 w-full text-sm
                text-gray-400
                hover:text-primary
                transition
                cursor-pointer
              "
            >
              Limpar filtros
            </button>
          )}
        </div>
      )}
    </div>
  );
}
