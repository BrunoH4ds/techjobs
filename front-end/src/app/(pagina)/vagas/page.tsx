"use client";

import { useState } from "react";
import { IconSearch } from "@tabler/icons-react";
import type { Vaga } from "@/types/vagas";
import FiltroMenu from "@/components/vagas/FiltroMenu";
import VagasList from "@/components/vagas/ListVagaCard";

const vagasMock: Vaga[] = [
  {
    id: 1,
    titulo: "Desenvolvedor Front-end",
    empresa: "TechCorp",
    local: "Remoto",
    tags: ["React", "Next.js", "Júnior"],
  },
  {
    id: 2,
    titulo: "Back-end Node.js",
    empresa: "InovaTech",
    local: "São Paulo - SP",
    tags: ["Node.js", "API", "Pleno"],
  },
  {
    id: 3,
    titulo: "Analista de Dados",
    empresa: "DataPlus",
    local: "Remoto",
    tags: ["Python", "SQL", "Pleno"],
  },
  {
    id: 4,
    titulo: "DevOps Engineer",
    empresa: "CloudOps",
    local: "Híbrido",
    tags: ["AWS", "Docker", "Sênior"],
  },
];

export default function VagasPage() {
  const [busca, setBusca] = useState("");
  const [filtrosAtivos, setFiltrosAtivos] = useState<string[]>([]);

  const vagasFiltradas = vagasMock.filter((vaga) => {
    const textoMatch =
      vaga.titulo.toLowerCase().includes(busca.toLowerCase()) ||
      vaga.empresa.toLowerCase().includes(busca.toLowerCase());

    const filtroMatch =
      filtrosAtivos.length === 0
        ? true
        : filtrosAtivos.some(
            (filtro) => vaga.tags.includes(filtro) || vaga.local === filtro
          );

    return textoMatch && filtroMatch;
  });

  return (
    <section className="px-6 py-12">
      <div className="flex flex-col justify-center gap-6">
        {/* Cabeçalho */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">
            Vagas em <span className="text-primary">Tecnologia</span>
          </h1>
          <p>
            Encontre oportunidades que combinam com seu perfil profissional.
          </p>
        </div>

        {/* Barra de busca */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <FiltroMenu
              filtrosAtivos={filtrosAtivos}
              setFiltrosAtivos={setFiltrosAtivos}
            />
          <div className="relative w-full">
            <IconSearch
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2"
            />
            <input
              type="text"
              placeholder="Buscar por vaga ou empresa..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="
              w-full pl-12 pr-4 py-3
              rounded-lg
              border border-border
              focus:outline-none
              focus:border-primary
            "
            />
          </div>
        </div>
        <VagasList vagas={vagasFiltradas} />
      </div>
    </section>
  );
}
