import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { projects } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { PlatformIcon } from "./icons";
import { ProjectVisual } from "./ProjectVisual";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

function StackBadges({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {stack.map((tech) => (
        <li
          key={tech}
          className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs text-foreground"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="SELECTED WORK"
      title={
        <>
          From ideas to <span className="text-gradient">engineered solutions.</span>
        </>
      }
      description="Real projects. Practical engineering. Continuous experimentation."
    >
      <div className="grid gap-8">
        {projects.map((project, i) => (
          <Reveal key={project.title}>
            <article className="glass-card group grid gap-8 p-5 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-12">
              <div className={cn("min-w-0", i % 2 === 1 && "lg:order-2")}>
                <ProjectVisual kind={project.visual} />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-sm tracking-[0.2em] text-flame">
                  PROJECT {project.number}
                </p>
                <h3 className="mt-3 text-2xl font-bold text-foreground sm:text-4xl">
                  {project.title}
                </h3>
                {project.subtitle ? (
                  <p className="mt-2 text-lg font-medium text-primary">{project.subtitle}</p>
                ) : null}
                <p className="mt-4 leading-relaxed text-muted-foreground">{project.summary}</p>
                <div className="mt-6">
                  <StackBadges stack={project.stack} />
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="glow" size="xl">
                        View Details <ArrowUpRight />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-h-[85vh] overflow-y-auto border-border bg-popover sm:max-w-xl">
                      <DialogHeader>
                        <p className="font-mono text-xs tracking-[0.2em] text-flame">
                          PROJECT {project.number}
                        </p>
                        <DialogTitle className="font-display text-2xl">{project.title}</DialogTitle>
                        <DialogDescription>
                          {project.subtitle ?? project.summary}
                        </DialogDescription>
                      </DialogHeader>
                      <ul className="grid gap-3">
                        {project.points.map((point) => (
                          <li
                            key={point}
                            className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm leading-relaxed text-muted-foreground"
                          >
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <StackBadges stack={project.stack} />
                    </DialogContent>
                  </Dialog>
                  {project.githubUrl ? (
                    <Button asChild variant="outlineRed" size="xl">
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <PlatformIcon platform="github" /> GitHub
                      </a>
                    </Button>
                  ) : (
                    <span className="text-sm text-muted-foreground">Repository link to be added</span>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
