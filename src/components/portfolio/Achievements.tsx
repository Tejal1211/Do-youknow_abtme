import { Award, ScrollText, ShieldCheck, Trophy, type LucideIcon } from "lucide-react";

import { achievements, type AchievementIcon } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const icons: Record<AchievementIcon, LucideIcon> = {
  trophy: Trophy,
  certificate: Award,
  shield: ShieldCheck,
  scroll: ScrollText,
};

export function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="RECOGNITION"
      title="Milestones earned. Knowledge in progress."
      tone="surface"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {achievements.map((item, i) => {
          const Icon = icons[item.icon];
          return (
            <Reveal key={item.title} delay={(i % 2) * 0.1}>
              <article className="glass-card group h-full p-6 hover:-translate-y-1 sm:p-7">
                <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-(image:--gradient-primary) text-primary-foreground">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-muted-foreground">{item.detail}</p>
                  </div>
                </div>
                {item.items.length > 0 ? (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.items.map((name) => (
                      <li
                        key={name}
                        className="rounded-full border border-flame/30 px-3 py-1 text-sm text-flame"
                      >
                        {name}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
