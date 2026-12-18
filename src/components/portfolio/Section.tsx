import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function Section({
  id,
  eyebrow,
  title,
  description,
  tone = "base",
  children,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: string | undefined;
  tone?: "base" | "surface";
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("relative py-20 sm:py-28", tone === "surface" && "bg-surface")}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-12 max-w-2xl sm:mb-16">
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-flame">
            <span className="h-px w-10 bg-(image:--gradient-primary)" aria-hidden />
            {eyebrow}
          </p>
          <h2
            id={`${id}-title`}
            className="text-3xl font-bold leading-tight text-foreground sm:text-5xl"
          >
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
          ) : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
