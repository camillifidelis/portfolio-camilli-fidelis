import { SectionHeading } from "./SectionHeading";

const PILLARS = [
  { code: "01", label: "Formação", text: "Sistemas de Informação — UFRRJ" },
  { code: "02", label: "Base técnica", text: "Desenvolvimento de software e sistemas" },
  { code: "03", label: "Direcionamento", text: "Gestão de Projetos de Tecnologia" },
];

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative py-24 md:py-32">
      <div className="container-premium grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <SectionHeading
          index="01"
          label="Sobre"
          title="Sobre mim."
          subtitle="Formação em tecnologia, visão de processos e direcionamento para Gestão de Projetos."
        />
        <div>
          <div data-reveal className="space-y-4 text-[1.02rem] leading-relaxed text-muted-foreground">
            <p>
              Sou formada em Sistemas de Informação pela UFRRJ. Durante a graduação, tive contato direto com
              desenvolvimento de software, banco de dados e engenharia de software — e percebi que o que mais me
              interessa é entender como as partes de um projeto se conectam: requisitos, pessoas, prazos e entregas.
            </p>
            <p>
              Essa percepção se fortaleceu em experiências como a Empresa Júnior Signal Jr., onde participei de
              levantamento de requisitos e documentação para clientes, e na organização de um projeto acadêmico de
              sistema de reservas, com cronograma e modelagem UML. Hoje atuo como instrutora de programação e
              robótica na SuperGeeks.
            </p>
            <p className="text-foreground/90">
              Concluí a capacitação Gerenciamento de Projetos na Prática, da Escola Virtual de Governo (EV.G), e sigo
              estudando metodologias e práticas de gerenciamento. Meu objetivo é atuar em Gestão de Projetos de
              Tecnologia, usando minha base técnica para aproximar planejamento, equipes e execução.
            </p>
          </div>
          <ol data-reveal className="mt-10 grid gap-3 sm:grid-cols-3">
            {PILLARS.map((p) => (
              <li key={p.code} className="surface-card rounded-2xl p-5">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-primary-soft">
                  {p.code} · {p.label}
                </p>
                <p className="mt-2 text-sm font-medium text-foreground">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
