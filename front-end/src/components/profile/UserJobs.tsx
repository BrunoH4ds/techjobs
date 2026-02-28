interface Props {
  onSelect: () => void;
}

export default function UserJobs({ onSelect }: Props) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-primary">
        Vagas candidatadas
      </h2>

      <div
        onClick={onSelect}
        className="cursor-pointer bg-secondary border border-border rounded-lg p-4 hover:border-primary transition"
      >
        Desenvolvedor Front-end — TechCorp
      </div>
    </section>
  );
}
