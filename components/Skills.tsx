"use client";
import { useState } from "react";
import { fallbackIcon, skillIcons } from "./skillIcons";

export default function Skills({ skills }: { skills: Record<string, string[]> }) {
  const cats = Object.keys(skills);
  const [active, setActive] = useState(cats[0]);

  return (
    <div className="grid gap-8 md:grid-cols-[220px_1fr]">
      <div role="tablist" aria-label="Skill categories" className="flex flex-wrap gap-2 md:flex-col md:flex-nowrap">
        {cats.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={active === c}
            onClick={() => setActive(c)}
            className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
              active === c ? "border-accent bg-card text-fg" : "border-transparent text-muted hover:text-fg"
            }`}
          >
            {c}
            <span className="font-mono text-xs text-muted">{skills[c].length}</span>
          </button>
        ))}
      </div>

      <div
        key={active}
        role="tabpanel"
        className="swap grid grid-cols-2 content-start gap-4 sm:grid-cols-3 lg:grid-cols-4"
      >
        {skills[active].map((s) => {
          const { icon: Icon, color } = skillIcons[s] ?? fallbackIcon;
          return (
            <div
              key={s}
              tabIndex={0}
              role="img"
              aria-label={s}
              style={{ "--c": color } as React.CSSProperties}
              className="group relative grid h-32 place-items-center overflow-hidden rounded-2xl border border-line bg-card transition duration-300 hover:-translate-y-1 hover:border-[var(--c)] focus-visible:-translate-y-1 focus-visible:border-[var(--c)]"
            >
              {/* soft glow in the skill's brand color */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 pointer-coarse:opacity-100"
                style={{
                  background:
                    "radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--c) 20%, transparent), transparent 70%)",
                }}
              />
              <Icon
                size={46}
                className="relative -translate-y-1 text-muted transition duration-300 group-hover:-translate-y-3 group-hover:scale-110 group-hover:text-[var(--c)] group-focus-visible:-translate-y-3 group-focus-visible:text-[var(--c)] pointer-coarse:text-[var(--c)]"
              />
              <span className="absolute inset-x-2 bottom-3 text-center text-[11px] leading-tight text-fg opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 pointer-coarse:opacity-100">
                {s}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
