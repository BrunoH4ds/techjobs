import type { Vaga } from "@/types/vagas";
import VagaCard from "./VagaCard";

interface Props {
  vagas: Vaga[];
}

export default function VagasList({ vagas }: Props) {
  if (vagas.length === 0) {
    return (
      <p className="text-center text-gray-400">
        Nenhuma vaga encontrada.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {vagas.map((vaga) => (
        <VagaCard key={vaga.id} vaga={vaga} />
      ))}
    </div>
  );
}
