import { Award, Bot, Briefcase, Download, ExternalLink, GraduationCap, KanbanSquare, Monitor, type LucideIcon } from "lucide-react";
import { TRAJECTORY, type TrajectoryIcon } from "@/content/portfolio";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./SectionHeading";

const ICONS: Record<TrajectoryIcon, LucideIcon> = {
  graduation: GraduationCap,
  certificate: Award,
  briefcase: Briefcase,
  kanban: KanbanSquare,
  monitor: Monitor,
  robot: Bot,
};

export function Trajectory() {
  return (
    <section id="trajetoria" aria-labelledby="trajetoria-title" className="relative py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent" />
      <div className="container-premium">
        <SectionHeading
          index="02"
          label="Trajetória"
          title="Formação e trajetória."
          subtitle="Graduação, certificações e experiências que desenvolveram competências transferíveis."
        />
        <div className="mt-14 space-y-12">
          {TRAJECTORY.map((group, gi) => (
            <div key={group.id} className="grid gap-6 md:grid-cols-[220px_1fr]">
              <p data-reveal className="flex items-baseline gap-3 md:pt-6">
                <span className="font-mono text-xs text-primary-soft">0{gi + 1}</span>
                <span className="font-display text-base font-medium">{group.label}</span>
              </p>
              <ol className="relative grid gap-4 border-l border-border pl-6 sm:grid-cols-2 sm:border-l-0 sm:pl-0">
                {group.items.map((item, index) => {
                  const Icon = ICONS[item.icon];
                  const spansBothColumns = group.items.length % 2 === 1 && index === group.items.length - 1;
                  return (
                    <li
                      key={item.title}
                      data-reveal
                      className={`group surface-card glow-hover relative flex flex-col rounded-3xl p-6 ${spansBothColumns ? "sm:col-span-2" : ""}`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <span className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-accent text-accent-foreground">
                          <Icon className="size-[18px]" strokeWidth={1.6} />
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">{item.period}</span>
                      </div>
                      <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm text-lavender">{item.org}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                      {item.skills && (
                        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Competências desenvolvidas">
                          {item.skills.map((s) => (
                            <li key={s} className="rounded-full border border-border px-2.5 py-1 font-mono text-[0.68rem] text-muted-foreground">
                              {s}
                            </li>
                          ))}
                        </ul>
                      )}
                      {item.link && (
                        <a href={item.link.href} target="_blank" rel="noreferrer" className="mt-5 self-start text-sm text-foreground underline underline-offset-4 hover:text-lavender">
                          {item.link.label}
                        </a>
                      )}
                      {item.certificate && (
                        <div className="mt-auto flex flex-wrap gap-2 pt-5">
                          <Button asChild variant="glass" size="sm">
                            <a
                              href={item.certificate.href}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Visualizar certificado: ${item.title}`}
                            >
                              <ExternalLink />
                              Visualizar
                            </a>
                          </Button>
                          <Button asChild variant="outline" size="sm">
                            <a
                              href={item.certificate.href}
                              download={item.certificate.filename}
                              aria-label={`Baixar certificado: ${item.title}`}
                            >
                              <Download />
                              Baixar
                            </a>
                          </Button>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
