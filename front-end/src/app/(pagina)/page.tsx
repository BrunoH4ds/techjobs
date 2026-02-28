import Benefits from "@/components/home/benefit";
import CTASection from "@/components/home/Cta";
import Hero from "@/components/home/hero";
import {
  IconBriefcase,
  IconClock,
  IconTrendingUp,
  IconUsers,
} from "@tabler/icons-react";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero
        title={
          <>
            Encontre sua próxima{" "}
            <span className="text-primary">oportunidade em tecnologia</span>
          </>
        }
        description="A TechJobs conecta desenvolvedores, designers e profissionais de TI às melhores vagas do mercado."
        imageSrc="/hero-tech.png"
        imageAlt="Profissionais de tecnologia trabalhando"
        showScrollIndicator
        buttons={[
          { label: "Ver Vagas", href: "/vagas" },
          {
            label: "Para Empresas",
            href: "/empresas",
            variant: "secondary",
          },
        ]}
      />
      <Benefits
        title={
          <>
            Por que usar a <span className="text-primary">TechJobs</span>?
          </>
        }
        items={[
          {
            icon: IconBriefcase,
            title: "Vagas Reais em Tecnologia",
            description:
              "Oportunidades atualizadas em desenvolvimento, dados, suporte e mais.",
          },
          {
            icon: IconClock,
            title: "Candidatura Rápida",
            description:
              "Encontre e aplique para vagas de forma simples e sem burocracia.",
          },
          {
            icon: IconTrendingUp,
            title: "Crescimento Profissional",
            description:
              "Impulsione sua carreira com vagas alinhadas ao seu perfil.",
          },
          {
            icon: IconUsers,
            title: "Conexão com Empresas",
            description:
              "Aproxime-se de empresas que buscam talentos como você.",
          },
        ]}
      />
      <CTASection
        title={
          <>
            Encontre sua próxima{" "}
            <span className="text-primary">oportunidade</span>
          </>
        }
        description="Explore vagas em empresas que valorizam tecnologia e inovação."
        buttonLabel="Ver vagas"
        buttonHref="/vagas"
      />
    </div>
  );
}
