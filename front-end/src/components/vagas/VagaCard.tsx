import Link from "next/link";
import type { Vaga } from "@/types/vagas";

export default function VagaCard({ vaga }: { vaga: Vaga }) {
  return (
    <Link
      href={`/vagas/${vaga.id}`}
      className="
        bg-secondary
        border border-border
        rounded-xl
        p-6
        flex flex-col md:flex-row md:items-center md:justify-between
        gap-4
        hover:border-primary
        transition
      "
    >
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-primary">
          {vaga.titulo}
        </h2>

        <p className="text-sm text-gray-400">
          {vaga.empresa} • {vaga.local}
        </p>

        <div className="flex flex-wrap gap-2">
          {vaga.tags.map((tag) => (
            <span
              key={tag}
              className="
                text-xs px-3 py-1
                rounded-full bg-secondary-hover border border-primary
              "
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
