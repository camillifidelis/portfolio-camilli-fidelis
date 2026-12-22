import { COMPETENCIES, COMPETENCY_LEVELS, STACK, type CompetencyLevel } from "@/content/portfolio";
import { SectionHeading } from "./SectionHeading";
import { cn } from "@/lib/utils";

const LEVEL_STYLE: Record<CompetencyLevel, string> = {
  conhecimento: "border-border text-foreground/85",
  utilizada: "border-border-strong bg-accent text-accent-foreground",
  aprendizado: "border-dashed border-border text-muted-foreground",
};

export function Competencies() {
  const techItems = STACK.filter((g) => g.label !== "Outras ferramentas").flatMap((g) => g.items.map((i) => i.name));
  return (
    <section id="competencias" aria-labelledby="competencias-title" className="relative py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent" />
      <div className="container-premium">
        <SectionHeading
          index="03"
          label="Competências"
          title="Competências e conhecimentos."
          subtitle="Conhecimentos que conectam tecnologia, planejamento e gestão."
        />

        <ul data-reveal className="mt-10 flex flex-wrap gap-4 text-xs text-muted-foreground" aria-label="Legenda">
          {(Object.keys(COMPETENCY_LEVELS) as CompetencyLevel[]).map((l) => (
            <li key={l} className="flex items-center gap-2">
              <span className={cn("inline-block h-3 w-6 rounded-full border", LEVEL_STYLE[l])} />
              {COMPETENCY_LEVELS[l]}
            </li>
          ))}
        </ul>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {COMPETENCIES.map((g) => (
            <article key={g.code} data-reveal className="surface-card rounded-3xl p-6 md:p-7">
              <p className="font-mono text-xs text-primary-soft">{g.code}</p>
              <h3 className="mt-2 text-lg font-semibold">{g.label}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{g.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li key={it.name} className={cn("rounded-full border px-3 py-1.5 text-xs", LEVEL_STYLE[it.level])}>
                    <span className="sr-only">{COMPETENCY_LEVELS[it.level]}: </span>
                    {it.name}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <article data-reveal className="surface-card mt-4 rounded-3xl p-6 md:p-7">
          <div className="md:flex md:items-baseline md:gap-6">
            <p className="font-mono text-xs text-primary-soft">04</p>
            <h3 className="text-lg font-semibold">Conhecimentos tecnológicos</h3>
            <p className="text-sm text-muted-foreground">Base técnica dos estudos e projetos de software.</p>
          </div>
          <ul className="mt-5 flex flex-wrap gap-2">
            {techItems.map((t) => (
              <li key={t} className="rounded-md border border-border bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground">{t}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
