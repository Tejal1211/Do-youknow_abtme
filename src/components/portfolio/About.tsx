import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

import { drivers } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

function Hl({ children, tone = "red" }: { children: ReactNode; tone?: "red" | "orange" }) {
  return (
    <span className={tone === "red" ? "font-medium text-primary" : "font-medium text-flame"}>
      {children}
    </span>
  );
}

const codeLines: { indent: number; parts: { t: string; c?: "k" | "s" | "m" }[] }[] = [
  { indent: 0, parts: [{ t: "// tejal.cpp", c: "m" }] },
  { indent: 0, parts: [{ t: "struct ", c: "k" }, { t: "Engineer {" }] },
  { indent: 1, parts: [{ t: "string ", c: "k" }, { t: "degree = " }, { t: '"B.E. Information Technology"', c: "s" }, { t: ";" }] },
  { indent: 1, parts: [{ t: "string ", c: "k" }, { t: "based = " }, { t: '"Mumbai, India"', c: "s" }, { t: ";" }] },
  { indent: 1, parts: [{ t: "vector<string> ", c: "k" }, { t: "focus = {" }] },
  { indent: 2, parts: [{ t: '"Systems Programming"', c: "s" }, { t: "," }] },
  { indent: 2, parts: [{ t: '"Compiler Design"', c: "s" }, { t: "," }] },
  { indent: 2, parts: [{ t: '"Performance Optimization"', c: "s" }, { t: "," }] },
  { indent: 2, parts: [{ t: '"AI-driven Innovation"', c: "s" }] },
  { indent: 1, parts: [{ t: "};" }] },
  { indent: 0, parts: [{ t: "};" }] },
];

const tone = { k: "text-flame", s: "text-foreground", m: "text-muted-foreground" } as const;

export function About() {
  return (
    <Section
      id="about"
      eyebrow="BEHIND THE CODE"
      title={
        <>
          Curiosity starts it.{" "}
          <span className="text-gradient">Engineering makes it real.</span>
        </>
      }
    >
      <div className="max-w-3xl">
        <Reveal>
          <p className="text-lg leading-relaxed text-muted-foreground">
            I&apos;m a final-year <Hl>Information Technology</Hl> engineering student who enjoys
            solving challenging problems and turning ideas into working products. My interests span{" "}
            <Hl>software engineering</Hl>, <Hl tone="orange">artificial intelligence</Hl>,{" "}
            <Hl>data structures, algorithms</Hl> and <Hl tone="orange">system design</Hl>. I enjoy
            understanding how things work beneath the surface, building practical applications and
            continuously improving the way software is designed, developed and optimized.
          </p>

          <h3 className="mt-10 text-xl font-semibold text-foreground">MY ENGINEERING MINDSET</h3>
          <ul className="mt-5 grid gap-3">
            {drivers.map((d) => (
              <li
                key={d}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 text-muted-foreground"
              >
                <ChevronRight className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
