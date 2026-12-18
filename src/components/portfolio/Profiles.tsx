import { ArrowUpRight } from "lucide-react";

import { codingProfiles } from "@/lib/portfolio-data";
import { PlatformIcon } from "./icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Profiles() {
  return (
    <Section
      id="profiles"
      eyebrow="BEYOND THE PORTFOLIO"
      title="Proof of work. Beyond the portfolio."
      description="Explore my code, problem-solving practice and technical footprint across platforms."
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {codingProfiles.map((p, i) => (
          <li key={p.key}>
            <Reveal delay={i * 0.06} className="h-full">
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.platform}: ${p.handle} (opens in a new tab)`}
                className="glass-card group flex h-full min-h-56 flex-col p-6 hover:-translate-y-1.5"
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-xl border border-border bg-background text-foreground transition-colors duration-300 group-hover:border-primary group-hover:text-primary">
                    <PlatformIcon platform={p.key} className="size-6" />
                  </span>
                  <ArrowUpRight
                    className="size-5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flame"
                    aria-hidden
                  />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-foreground">{p.platform}</h3>
                <p className="mt-1 truncate font-mono text-xs text-flame">@{p.handle}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {p.description}
                </p>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
