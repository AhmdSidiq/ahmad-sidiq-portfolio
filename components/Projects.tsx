"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

type Project = {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  year: string;
  link?: string; // optional: enterprise projects have no public link
};

const group = (p: Project) =>
  /Enterprise|Production/.test(p.category) ? "Enterprise" : /Cybersecurity/.test(p.category) ? "Security" : "Web apps";

export default function Projects({ projects }: { projects: Project[] }) {
  const filters = ["All", "Enterprise", "Web apps", "Security"];
  const [f, setF] = useState("All");
  const shown = projects.filter((p) => f === "All" || group(p) === f);

  // Cursor-follow glow: writes the pointer position into CSS variables.
  const track = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {filters.map((x) => (
          <button
            key={x}
            onClick={() => setF(x)}
            aria-pressed={f === x}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              f === x ? "border-fg bg-fg text-bg" : "border-line text-muted hover:text-fg"
            }`}
          >
            {x}
          </button>
        ))}
      </div>

      <div key={f} className="mt-8 grid gap-5 md:grid-cols-2">
        {shown.map((p) => {
          const Card: React.ElementType = p.link ? "a" : "div";
          const linkProps = p.link ? { href: p.link, target: "_blank", rel: "noreferrer" } : {};

          return (
            <Card
              key={p.title}
              {...linkProps}
              onMouseMove={track}
              className={`swap group relative overflow-hidden rounded-2xl border border-line bg-card p-7 transition ${
                p.link ? "hover:border-accent" : ""
              }`}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(320px circle at var(--mx,50%) var(--my,50%), color-mix(in srgb, var(--accent) 16%, transparent), transparent 70%)",
                }}
              />
              <div className="relative">
                <div className="flex items-center justify-between text-sm text-muted">
                  <span>{p.category}</span>
                  <span className="font-mono">{p.year}</span>
                </div>
                <h3 className="mt-6 flex items-start justify-between gap-4 font-display text-2xl font-semibold">
                  {p.title}
                  {p.link && (
                    <ArrowUpRight className="mt-1 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  )}
                </h3>
                <p className="mt-3 leading-7 text-muted">{p.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.technologies.map((t) => (
                    <li key={t} className="rounded-md bg-bg px-2.5 py-1 font-mono text-xs text-muted">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}
