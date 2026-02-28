"use client";

import { useParams } from "next/navigation";
import {
  IconMapPin,
  IconBuilding,
  IconClock,
  IconArrowLeft,
  IconAlertTriangle,
} from "@tabler/icons-react";
import Link from "next/link";

/* Mock – depois você troca por API */
const vagasMock = [
  {
    id: "1",
    titulo: "Desenvolvedor Front-end",
    empresa: "TechCorp",
    local: "Remoto",
    tipo: "Tempo integral",
    nivel: "Júnior",
    descricao:
      "Estamos buscando um desenvolvedor Front-end para atuar na criação de interfaces modernas e acessíveis.",
    responsabilidades: [
      "Desenvolver interfaces com React e Next.js",
      "Trabalhar em conjunto com designers",
      "Manter boas práticas de código",
    ],
    requisitos: [
      "Conhecimento em HTML, CSS e JavaScript",
      "Experiência básica com React",
      "Noções de Git",
    ],
    diferenciais: ["Conhecimento em Tailwind CSS", "Experiência com testes"],
    tags: ["React", "Next.js", "Júnior"],
  },
];

export default function VagaPage() {
  const params = useParams();
  const vaga = vagasMock.find((v) => v.id === params.id);

  if (!vaga) {
    return (
      <section className="flex items-center justify-center px-6 py-12">
        <div
          className="
          max-w-md w-full
          bg-gray-900
          border border-border
          rounded-2xl
          p-8
          text-center
          shadow-lg
        "
        >
          <div className="flex justify-center mb-4">
            <IconAlertTriangle size={48} className="text-primary" />
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-2">
            Vaga não encontrada
          </h2>

          <p className="text-gray-400 mb-6">
            A vaga que você está tentando acessar não existe ou foi removida.
          </p>

          <Link
            href="/vagas"
            className="
            inline-flex items-center justify-center
            gap-2
            bg-primary
            text-black
            px-6 py-3
            rounded-lg
            font-semibold
            hover:bg-primary-hover
            transition-colors
          "
          >
            Voltar para vagas
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="px-6 py-12">
      <div className="flex flex-col justify-center gap-8">
        {/* Voltar */}
        <Link
          href="/vagas"
          className="
          inline-flex
          items-center
          gap-2
          bg-primary
                text-black
                px-6 py-3
                rounded-lg
                font-semibold
                hover:bg-primary-hover
                transition-colors"
        >
          <IconArrowLeft size={18} />
          Voltar para vagas
        </Link>

        {/* Card principal */}
        <div className="bg-secondary border border-border rounded-2xl p-8 space-y-6">
          {/* Cabeçalho */}
          <div className="space-y-3">
            <h1 className="text-3xl font-bold text-primary">{vaga.titulo}</h1>

            <div className="flex flex-wrap gap-4 text-sm">
              <span className="flex items-center gap-1">
                <IconBuilding size={18} />
                {vaga.empresa}
              </span>
              <span className="flex items-center gap-1">
                <IconMapPin size={18} />
                {vaga.local}
              </span>
              <span className="flex items-center gap-1">
                <IconClock size={18} />
                {vaga.tipo}
              </span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {vaga.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full bg-secondary-hover border border-primary"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Descrição */}
          <section className="space-y-2">
            <h2 className="text-xl font-semibold">Descrição da vaga</h2>
            <p className=" leading-relaxed">{vaga.descricao}</p>
          </section>

          {/* Responsabilidades */}
          <section className="space-y-2">
            <h2 className="text-xl font-semibold">Responsabilidades</h2>
            <ul className="list-disc list-inside space-y-1">
              {vaga.responsabilidades.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Requisitos */}
          <section className="space-y-2">
            <h2 className="text-xl font-semibold">Requisitos</h2>
            <ul className="list-disc list-inside space-y-1">
              {vaga.requisitos.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Diferenciais */}
          <section className="space-y-2">
            <h2 className="text-xl font-semibold">Diferenciais</h2>
            <ul className="list-disc list-inside space-y-1">
              {vaga.diferenciais.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {/* CTA */}
          <div className="pt-4 flex justify-end">
            <button
              className="
                bg-primary
                text-black
                px-6 py-3
                rounded-lg
                font-semibold
                hover:bg-primary-hover
                transition-colors
                cursor-pointer
              "
            >
              Candidatar-se
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
