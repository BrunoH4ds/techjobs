import Link from "next/link";

export default function FooterNavLinks() {
  return (
    <div className="flex flex-col items-center gap-2">
      <Link
        href="/"
        className="
          hover:text-primary
          transition-colors
        "
      >
        Início
      </Link>

      <Link
        href="/vagas"
        className="
          hover:text-primary
          transition-colors
        "
      >
        Vagas
      </Link>

      <Link
        href="/empresas"
        className="
          hover:text-primary
          transition-colors
        "
      >
        Empresas
      </Link>

      <Link
        href="/entrar"
        className="
          hover:text-primary
          transition-colors
        "
      >
        Entrar
      </Link>
    </div>
  );
}
