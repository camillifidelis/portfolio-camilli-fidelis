import { CalendarRange, Cpu, ListChecks, Users, type LucideIcon } from "lucide-react";
import { CONTRIBUTIONS, type Contribution as C } from "@/content/portfolio";
import { SectionHeading } from "./SectionHeading";

const ICONS: Record<C["icon"], LucideIcon> = { plan: CalendarRange, track: ListChecks, people: Users, tech: Cpu };

export function Contribution() {
  return (
    <section aria-labelledby="contribuicao-title" className="relative py-24 md:py-28">
      <div className="container-premium">
        <SectionHeading
          index="—"
          label="Como posso contribuir"
          title="Conectando tecnologia, organização e resultados."
          subtitle="O tipo de contribuição que busco oferecer em projetos de tecnologia."
        />
        <ol className="relative mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div aria-hidden="true" className="pointer-events-none absolute left-0 right-0 top-[2.6rem] hidden h-px bg-gradient-to-r from-transparent via-border-strong to-transparent lg:block" />
          {CONTRIBUTIONS.map((c, i) => {
            const Icon = ICONS[c.icon];
            return (
              <li key={c.title} data-reveal style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties} className="surface-card relative rounded-3xl p-6">
                <span className="relative inline-flex size-10 items-center justify-center rounded-xl border border-border-strong bg-background text-lavender">
                  <Icon className="size-[18px]" strokeWidth={1.6} />
                </span>
                <p className="mt-5 font-mono text-[0.68rem] text-muted-foreground">Etapa 0{i + 1}</p>
                <h3 className="mt-1 text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
