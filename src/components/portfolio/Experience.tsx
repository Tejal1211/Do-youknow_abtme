import { Briefcase } from "lucide-react";

import { experience } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="EXPERIENCE"
      title="Experience that shaped how I build."
      tone="surface"
    >
      <ol className="grid gap-6">
        {experience.map((job, i) => (
          <li key={job.role}>
            <Reveal delay={i * 0.08}>
              <article className="glass-card group relative overflow-hidden p-6 sm:p-8">
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-1 bg-(image:--gradient-primary) opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-start">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-primary/40 bg-primary/10 text-primary">
                    <Briefcase className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold text-foreground">{job.role}</h3>
                    <p className="mt-1 font-medium text-flame">{job.company}</p>
                  </div>
                  {job.period ? (
                    <p className="w-fit rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">
                      {job.period}
                    </p>
                  ) : null}
                </div>
                <ul className="mt-6 grid gap-3 sm:pl-16">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-muted-foreground"
                    >
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
