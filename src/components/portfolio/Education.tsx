import { GraduationCap } from "lucide-react";

import { education } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Education() {
  return (
    <Section id="education" eyebrow="EDUCATION" title="Built on fundamentals. Driven by curiosity." tone="surface">
      <ol className="relative ml-3 border-l border-border sm:ml-6">
        {education.map((item, i) => (
          <li key={item.title} className="relative pb-8 pl-8 last:pb-0 sm:pl-12">
            <span
              aria-hidden
              className="absolute -left-[7px] top-8 size-3.5 rounded-full bg-primary shadow-[0_0_18px_4px_color-mix(in_oklab,var(--primary)_60%,transparent)]"
            />
            <Reveal delay={i * 0.1}>
              <article className="glass-card grid gap-5 p-6 hover:-translate-y-1 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:p-7">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-primary/40 bg-primary/10 text-primary">
                  <GraduationCap className="size-6" aria-hidden />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-muted-foreground">{item.school}</p>
                </div>
                <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
                  <span className="font-mono text-sm text-muted-foreground">{item.period}</span>
                  <span className="font-display text-lg font-bold text-flame">{item.result}</span>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
