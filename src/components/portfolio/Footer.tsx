import { codingProfiles, navItems, profile } from "@/lib/portfolio-data";
import { PlatformIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0">
          <p className="font-display text-2xl font-bold text-foreground">{profile.name}</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Still curious. Always building. Never standing still.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {codingProfiles.map((p) => (
              <li key={p.key}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${p.platform} (opens in a new tab)`}
                  className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  <PlatformIcon platform={p.key} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-3 gap-x-8 gap-y-3 text-sm">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-muted-foreground transition-colors hover:text-flame">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto w-full max-w-6xl px-5 py-5 text-xs text-muted-foreground sm:px-8">
          © 2026 {profile.name}. {profile.location}.
        </p>
      </div>
    </footer>
  );
}
