import { BrainCircuit, Code2, Cpu, Database, Network, Wrench, type LucideIcon } from "lucide-react";

import { skillGroups, type SkillGroupKey } from "@/lib/portfolio-data";
import { TechIcon } from "./icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const groupIcons: Record<SkillGroupKey, LucideIcon> = {
  languages: Code2,
  core: Network,
  systems: Cpu,
  tools: Wrench,
  databases: Database,
  ai: BrainCircuit,
};

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="TECHNICAL ARSENAL"
      title="Tools I use. Technologies I explore."
      description="Languages, fundamentals and tools I use across coursework, internships and projects."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = groupIcons[group.key];
          return (
            <Reveal key={group.key} delay={(i % 3) * 0.08}>
              <article className="glass-card group h-full p-6 hover:-translate-y-1">
                <div className="flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-background text-flame transition-colors duration-300 group-hover:border-primary/60 group-hover:text-primary">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="min-w-0 text-lg font-semibold text-foreground">{group.title}</h3>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1.5 text-sm text-muted-foreground transition-colors duration-300 hover:border-flame/60 hover:text-foreground"
                    >
                      <TechIcon name={skill} className="size-3.5 shrink-0 text-foreground/80" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
