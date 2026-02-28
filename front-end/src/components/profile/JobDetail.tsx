interface Props {
  onBack: () => void;
}

export default function JobDetail({ onBack }: Props) {
  return (
    <section className="bg-secondary border border-border rounded-xl p-6 space-y-3">
      <button
        onClick={onBack}
        className="text-sm text-primary hover:underline"
      >
        ← Voltar
      </button>

      <h2 className="text-xl font-bold text-primary">
        Desenvolvedor Front-end
      </h2>
      <p>Status: Em análise</p>
      <p>Descrição completa da vaga...</p>
    </section>
  );
}
