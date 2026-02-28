import { TablerIcon } from "@tabler/icons-react";

interface BenefitItem {
  icon: TablerIcon;
  title: string;
  description: string;
}

interface BenefitsProps {
  title?: React.ReactNode;
  items: BenefitItem[];
  columns?: 2 | 3 | 4;
  bordered?: boolean; // controla bordas do card
  sectionBordered?: boolean; // controla borda da section
}

export default function Benefits({
  title,
  items,
  columns = 4,
  bordered = true,
  sectionBordered = true,
}: BenefitsProps) {
  const gridCols = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-3",
    4: "grid-cols- sm:grid-cols-2 md:grid-cols-4",
  };

  return (
    <section
      className={`
        bg-secondary-hover
        text-center
        ${sectionBordered ? "border-y border-border py-16 px-6" : ""}
      `}
    >
      {/* Título opcional */}
      {title && (
        <h2 className="text-4xl font-bold mb-12">
          {title}
        </h2>
      )}

      <div
        className={`
           mx-auto grid gap-10
          ${gridCols[columns]}
        `}
      >
        {items.map((item, index) => (
          <div
            key={index}
            className={`
              flex flex-col items-center gap-4
              bg-secondary
              rounded-xl
              p-6
              transition
              ${
                bordered
                  ? "border border-border hover:border-primary hover:shadow"
                  : ""
              }
            `}
          >
            <item.icon size={48} className="text-primary" />

            <h3 className="font-semibold text-lg">
              {item.title}
            </h3>

            <p className="text-sm text-gray-400">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
