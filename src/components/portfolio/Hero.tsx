import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { codingProfiles, heroFacts, profile } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { PlatformIcon } from "./icons";
import { ResumeButton } from "./ResumeButton";

const headline: { text: string; accent?: boolean }[][] = [
  [{ text: "THINK" }, { text: "BEYOND", accent: true }],
  [{ text: "CODE." }],
  [{ text: "BUILD" }, { text: "WHAT" }, { text: "MATTERS.", accent: true }],
];

export function Hero() {
  let wordIndex = 0;
  return (
    <section id="home" aria-label="Introduction" className="px-3 pt-20 sm:px-5">
      <div className="hero-panel relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-primary/40">
        {profile.heroBackdropUrl ? (
          <img
            src={profile.heroBackdropUrl}
            alt=""
            fetchPriority="high"
            width={1457}
            height={1079}
            className="absolute inset-0 size-full object-cover object-[72%_20%]"
          />
        ) : null}
        {/* Darkens the side the text sits on so it stays readable over the photo */}
        <div
          aria-hidden
          className="absolute inset-0 bg-background/55 lg:bg-transparent lg:bg-linear-to-r lg:from-background/85 lg:via-background/35 lg:to-transparent"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-background/90 to-transparent"
        />
        {/* Oversized backdrop lettering, fading out before it reaches the portrait */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-6 select-none overflow-hidden whitespace-nowrap px-4 font-display font-bold uppercase leading-[0.8] tracking-tighter text-primary/45 lg:[mask-image:linear-gradient(to_right,black_40%,transparent_62%)] sm:px-10"
        >
          <span className="block text-[17vw] xl:text-[14rem]">ELEVATE</span>
        </div>

        <div className="relative grid grid-cols-1 gap-12 px-5 pb-10 pt-24 sm:px-10 sm:pt-32 lg:min-h-[44rem] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-6 lg:pt-44">
          <div className="min-w-0">
            <p className="mt-6 font-display text-xs font-semibold uppercase tracking-[0.22em] text-primary/80 sm:text-sm">
              SOFTWARE ENGINEERING × ARTIFICIAL INTELLIGENCE
            </p>

            <h1 className="mt-2 font-display font-bold uppercase leading-[0.95] tracking-tighter text-foreground">
              <span className="mb-4 block text-sm font-semibold normal-case tracking-[0.25em] text-flame">
                {profile.name}
              </span>
              {headline.map((line, li) => (
                <span key={li} className="block text-[10vw] sm:text-5xl lg:text-6xl">
                  {line.map((word) => {
                    const i = wordIndex++;
                    return (
                      <motion.span
                        key={word.text}
                        className={cn("mr-[0.25em] inline-block", word.accent && "text-primary")}
                        initial={{ opacity: 0, y: "0.5em" }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {word.text}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.intro}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.95 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button asChild variant="glow" size="xl">
                <a href="#projects">
                  Explore Selected Work <ArrowUpRight />
                </a>
              </Button>
              <Button asChild variant="outlineRed" size="xl">
                <a href="#contact">Let&apos;s Connect</a>
              </Button>
              <ResumeButton />
            </motion.div>

            <p className="mt-5 text-xs font-medium tracking-wide text-muted-foreground/90 sm:text-sm">
              Driven by curiosity. Defined by what I build.
            </p>

            <ul className="mt-8 flex flex-wrap items-center gap-2.5" aria-label="Profiles">
              {codingProfiles.map((p) => (
                <li key={p.key}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.platform} (opens in a new tab)`}
                    className="grid size-11 place-items-center rounded-full border border-border bg-background/40 text-muted-foreground backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-foreground"
                  >
                    <PlatformIcon platform={p.key} className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="relative grid grid-cols-2 border-t border-foreground/10 bg-background/40 backdrop-blur-md lg:grid-cols-4">
          {heroFacts.map((fact, i) => (
            <div
              key={fact.label}
              className={cn(
                "flex flex-col-reverse items-center gap-1.5 px-4 py-6 text-center",
                i % 2 === 1 && "border-l border-foreground/10",
                i >= 2 && "border-t border-foreground/10 lg:border-t-0",
                i === 2 && "lg:border-l",
              )}
            >
              <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                {fact.label}
              </dt>
              <dd className="font-display text-3xl font-bold text-flame">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
