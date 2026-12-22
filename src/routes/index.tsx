import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/portfolio/SiteHeader";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Projects } from "@/components/portfolio/Projects";
import { Trajectory } from "@/components/portfolio/Trajectory";
import { Competencies } from "@/components/portfolio/Competencies";
import { Contribution } from "@/components/portfolio/Contribution";
import { Contact } from "@/components/portfolio/Contact";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { VLibras } from "@/components/portfolio/VLibras";
import { useReveal } from "@/hooks/use-reveal";

const TITLE = "Camilli Fidelis | Gestão de Projetos e Tecnologia";
const DESCRIPTION =
  "Camilli Fidelis, formada em Sistemas de Informação pela UFRRJ, com direcionamento profissional para Gestão de Projetos e Tecnologia: planejamento, metodologias ágeis, Scrum e Kanban.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Camilli Fidelis",
          url: "https://camillifidelis.netlify.app/",
          jobTitle: "Gestão de Projetos e Tecnologia",
          alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Federal Rural do Rio de Janeiro" },
          knowsAbout: ["Gestão de Projetos", "Projetos de TI", "Metodologias Ágeis", "Scrum", "Kanban", "Sistemas de Informação"],
          sameAs: ["https://www.linkedin.com/in/camilli-fidelis", "https://github.com/camillifidelis"],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo">
        <Hero />
        <About />
        <Trajectory />
        <Competencies />
        <Contribution />
        <Projects />
        <Contact />
      </main>
      <SiteFooter />
      <VLibras />
    </>
  );
}
