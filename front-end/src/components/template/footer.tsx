import Logo from "../shared/Logo";
import { IconMail } from "@tabler/icons-react";
import FooterNavLinks from "../comp_template/footerComp/FooterNavLinks";
import Social from "../comp_template/footerComp/Social";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="
        bg-secondary
        rounded-t-md
        shadow
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Coluna 1: Logo + descrição */}
        <div className="flex flex-col items-center gap-4">
          <Logo width={150} />
          <p className="text-sm text-center md:text-left max-w-xs">
            A TechJobs conecta talentos da tecnologia a oportunidades reais em
            desenvolvimento, dados, infraestrutura e inovação.
          </p>
        </div>

        {/* Coluna 2: Links */}
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-semibold mb-4">
            Navegação
          </h3>
          <FooterNavLinks />
        </div>

        {/* Coluna 3: Contato + Social */}
        <div className="flex flex-col items-center md:items-end">
          <h3 className="text-lg font-semibold mb-4">
            Contato
          </h3>

          <div className="flex items-center gap-2 mb-4">
            <IconMail size={18} />
            <a
              href="mailto:contato@techjobs.com"
              className="hover:text-primary transition-colors"
            >
              contato@techjobs.com
            </a>
          </div>

          <div className="flex items-center gap-4">
            <Social />
          </div>
        </div>
      </div>

      {/* Linha inferior */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-sm">
          <p>
            © {year} TechJobs. Todos os direitos reservados.
          </p>
          <p>
            Construindo carreiras na tecnologia.
          </p>
        </div>
      </div>
    </footer>
  );
}
