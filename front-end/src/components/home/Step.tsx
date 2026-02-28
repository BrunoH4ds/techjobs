interface StepItem {
  number: string;
  title: string;
  text: string;
}

interface StepsSectionProps {
  title?: React.ReactNode;
  steps: StepItem[];
  columns?: 2 | 3 | 4;
  bordered?: boolean;
}

export default function StepsSection({
  title,
  steps,
  columns = 3,
  bordered = true,
}: StepsSectionProps) {
  const gridCols = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-4",
  };

  return (
    <section
      className={`
        bg-secondary
        rounded-2xl
        p-10
        ${bordered ? "border border-border" : ""}
      `}
    >
      {/* Título opcional */}
      {title && (
        <h2 className="text-3xl font-bold text-center mb-10">
          {title}
        </h2>
      )}

      <div
        className={`
          grid gap-8
          ${gridCols[columns]}
        `}
      >
        {steps.map((step, index) => (
          <div
            key={index}
            className="
              flex flex-col items-center text-center gap-4
            "
          >
            {/* Número */}
            <div
              className="
                w-12 h-12
                flex items-center justify-center
                rounded-full
                bg-primary
                text-black
                font-bold text-lg
              "
            >
              {step.number}
            </div>

            <h3 className="text-xl font-semibold">
              {step.title}
            </h3>

            <p className="text-sm text-gray-400 max-w-xs">
              {step.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
