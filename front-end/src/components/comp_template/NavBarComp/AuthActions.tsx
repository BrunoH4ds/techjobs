import Link from "next/link";

export default function AuthActions() {
  return (
    <div className="flex items-center gap-3">
      {/* Botão Empresa */}
      <Link
        href="/empresas"
        className="
          px-4 py-2 rounded-lg
          border border-primary
          text-primary
          hover:bg-primary
          hover:text-black
          transition-colors
        "
      >
        Empresa
      </Link>

      {/* Botão Entrar */}
      <Link
        href="/entrar"
        className="
          px-4 py-2 rounded-lg
          bg-primary
          text-black
          hover:bg-primary-hover
          transition-colors
        "
      >
        Entrar
      </Link>
    </div>
  );
}
