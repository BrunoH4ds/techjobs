import { IconLoader2 } from "@tabler/icons-react";

export default function Loading() {
  return (
    <div className="flex flex-col justify-center items-center h-screen gap-6 bg-secondary transition-all duration-300">
      {/* Texto animado */}
      <div className="flex items-center gap-2 text-2xl font-medium">
        <IconLoader2 className="animate-spin text-primary" size={28} />
        <span>Carregando...</span>
      </div>
    </div>
  );
}


