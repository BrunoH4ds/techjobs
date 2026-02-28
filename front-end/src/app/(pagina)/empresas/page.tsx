"use client";

import {
  IconTarget,
  IconUsers,
  IconRocket,
  IconChecklist,
  IconBuilding,
} from "@tabler/icons-react";
import Hero from "@/components/home/hero";
import Benefits from "@/components/home/benefit";
import StepsSection from "@/components/home/Step";
import InfoListCard from "@/components/home/InfoListCard";
import CTASection from "@/components/home/Cta";

export default function EmpresasPage() {
  return (
    <div className="flex flex-col gap-20 px-6 py-16 max-w-7xl mx-auto">
      <Hero
        title={
          <>
            Conecte sua empresa a{" "}
            <span className="text-primary">talentos em tecnologia</span>
          </>
        }
        description="Publique vagas, alcance profissionais qualificados e construa equipes de alto desempenho."
        imageSrc="/hero-empresas.png"
        imageAlt="Equipe de tecnologia colaborando"
        buttons={[
          {
            label: "Cadastrar Empresa",
            href: "/cadastrar",
          },
          {
            label: "Ver Vagas",
            href: "/vagas",
            variant: "secondary",
          },
        ]}
        minHeight=""
      />

      <InfoListCard
        items={[
          {
            icon: IconChecklist,
            text: "Publique vagas em minutos",
          },
          {
            icon: IconUsers,
            text: "Alcance candidatos qualificados",
          },
          {
            icon: IconRocket,
            text: "Destaque sua empresa no mercado tech",
          },
        ]}
      />

      <Benefits
        sectionBordered={false}
        items={[
          {
            icon: IconUsers,
            title: "Talentos Qualificados",
            description:
              "Alcance profissionais focados em tecnologia e inovação.",
          },
          {
            icon: IconRocket,
            title: "Publicação Rápida",
            description: "Crie e publique vagas em poucos minutos.",
          },
          {
            icon: IconTarget,
            title: "Contratações Assertivas",
            description:
              "Encontre candidatos alinhados ao perfil da sua empresa.",
          },
          {
            icon: IconBuilding,
            title: "Marca Empregadora",
            description: "Fortaleça sua presença no mercado tech.",
          },
        ]}
      />

      <StepsSection
        title="Como funciona"
        steps={[
          {
            number: "1",
            title: "Cadastre sua empresa",
            text: "Crie um perfil com informações claras e atrativas.",
          },
          {
            number: "2",
            title: "Publique suas vagas",
            text: "Defina requisitos, benefícios e modelo de trabalho.",
          },
          {
            number: "3",
            title: "Receba candidatos",
            text: "Conecte-se diretamente com profissionais de tecnologia.",
          },
        ]}
      />

      <CTASection
        title={
          <>
            Pronto para contratar{" "}
            <span className="text-primary">talentos tech</span>?
          </>
        }
        description="Comece agora e publique sua primeira vaga gratuitamente."
        buttonLabel="Começar agora"
        buttonHref="/cadastrar"
        paddingy={false}
      />
    </div>
  );
}
