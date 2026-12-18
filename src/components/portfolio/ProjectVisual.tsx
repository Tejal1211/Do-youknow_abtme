import type { ProjectVisual as Kind } from "@/lib/portfolio-data";

// Abstract illustrations for each project. They are decorative, not screenshots.

function Crowd() {
  const rings = [150, 115, 80, 45];
  const dots = Array.from({ length: 46 }, (_, i) => {
    const ring = rings[i % rings.length] ?? 80;
    const angle = (i * 137.5 * Math.PI) / 180;
    return {
      x: 200 + Math.cos(angle) * ring * 1.15,
      y: 130 + Math.sin(angle) * ring * 0.62,
      hot: i % 5 === 0,
      r: i % 5 === 0 ? 5 : 3,
    };
  });
  return (
    <svg viewBox="0 0 400 260" className="size-full" aria-hidden>
      {rings.map((r) => (
        <ellipse key={r} cx="200" cy="130" rx={r * 1.15} ry={r * 0.62} fill="none" stroke="var(--border)" strokeWidth="1.5" />
      ))}
      <ellipse cx="200" cy="130" rx="28" ry="15" fill="var(--primary)" opacity="0.25" />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.hot ? "var(--primary)" : "var(--flame)"} opacity={d.hot ? 0.95 : 0.45} />
      ))}
      <path d="M40 228 C110 190, 150 215, 200 160 S 320 110, 362 60" fill="none" stroke="var(--foreground)" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="5 6" />
      <circle cx="362" cy="60" r="5" fill="var(--foreground)" />
    </svg>
  );
}

function Vision() {
  return (
    <div className="relative size-full">
      <svg viewBox="0 0 400 260" className="size-full" aria-hidden>
        <defs>
          <clipPath id="vision-left"><rect x="0" y="0" width="200" height="260" /></clipPath>
          <clipPath id="vision-right"><rect x="200" y="0" width="200" height="260" /></clipPath>
        </defs>
        <g clipPath="url(#vision-left)">
          <circle cx="150" cy="120" r="70" fill="var(--primary)" opacity="0.55" />
          <rect x="190" y="110" width="130" height="100" rx="10" fill="var(--flame)" opacity="0.45" />
          <polygon points="60,220 120,150 180,220" fill="var(--foreground)" opacity="0.18" />
        </g>
        <g clipPath="url(#vision-right)" fill="none" strokeWidth="2">
          <circle cx="150" cy="120" r="70" stroke="var(--primary)" />
          <rect x="190" y="110" width="130" height="100" rx="10" stroke="var(--flame)" />
          <rect x="250" y="40" width="96" height="62" stroke="var(--foreground)" strokeOpacity="0.7" strokeDasharray="6 5" />
          <path d="M250 52 V40 H262 M334 40 H346 V52 M346 90 V102 H334 M262 102 H250 V90" stroke="var(--primary)" />
        </g>
        <line x1="200" y1="0" x2="200" y2="260" stroke="var(--foreground)" strokeOpacity="0.6" />
      </svg>
      <div aria-hidden className="animate-scan absolute inset-y-0 left-0 w-1/2">
        <div className="absolute inset-y-0 right-0 w-px bg-primary shadow-[0_0_16px_3px_var(--primary)]" />
      </div>
    </div>
  );
}

function Revenue() {
  const bars = [70, 95, 60, 120, 88, 40, 132, 104, 58, 146];
  return (
    <svg viewBox="0 0 400 260" className="size-full" aria-hidden>
      {[60, 110, 160, 210].map((y) => (
        <line key={y} x1="24" x2="376" y1={y} y2={y} stroke="var(--border)" strokeDasharray="3 6" />
      ))}
      {bars.map((h, i) => (
        <rect key={i} x={34 + i * 34} y={222 - h} width="18" height={h} rx="4" fill={i === 5 || i === 8 ? "var(--primary)" : "var(--foreground)"} opacity={i === 5 || i === 8 ? 0.9 : 0.14} />
      ))}
      <path d="M43 150 L77 124 L111 158 L145 98 L179 130 L213 180 L247 86 L281 114 L315 162 L349 72" fill="none" stroke="var(--flame)" strokeWidth="2.5" strokeLinejoin="round" />
      {[[213, 180], [315, 162]].map(([x, y]) => (
        <g key={`${x}`}>
          <circle cx={x} cy={y} r="13" fill="none" stroke="var(--primary)" strokeOpacity="0.5" />
          <circle cx={x} cy={y} r="5" fill="var(--primary)" />
        </g>
      ))}
    </svg>
  );
}

export function ProjectVisual({ kind }: { kind: Kind }) {
  return (
    <div className="relative aspect-[20/13] w-full overflow-hidden rounded-2xl border border-border bg-background">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,color-mix(in_oklab,var(--primary)_22%,transparent),transparent_60%)]"
      />
      <div className="relative size-full transition-transform duration-700 group-hover:scale-[1.04]">
        {kind === "crowd" ? <Crowd /> : kind === "vision" ? <Vision /> : <Revenue />}
      </div>
    </div>
  );
}
