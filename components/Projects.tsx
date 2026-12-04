"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Images, X } from "lucide-react";

type Project = {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  year: string;
  link?: string; // public repo or live site
  images?: string[]; // screenshots; when present, clicking the card opens a gallery
};

const group = (p: Project) =>
  /Enterprise|Production/.test(p.category) ? "Enterprise" : /Cybersecurity/.test(p.category) ? "Security" : "Web apps";

/* ---------- Screenshot gallery (modal) ---------- */
function Gallery({ project, onClose }: { project: Project; onClose: () => void }) {
  const imgs = project.images!;
  const [i, setI] = useState(0);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const prev = () => setI((x) => (x - 1 + imgs.length) % imgs.length);
  const next = () => setI((x) => (x + 1) % imgs.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // lock page scroll while open
    closeBtn.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} screenshots`}
      onClick={onClose}
      className="fixed inset-0 z-[100] grid place-items-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="swap w-full max-w-5xl rounded-2xl border border-line bg-card p-4 md:p-6"
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-semibold">{project.title}</h3>
            <p className="font-mono text-xs text-muted">
              {i + 1} / {imgs.length}
            </p>
          </div>
          <button
            ref={closeBtn}
            onClick={onClose}
            aria-label="Close gallery"
            className="grid size-10 place-items-center rounded-full border border-line text-muted transition hover:text-fg"
          >
            <X size={18} />
          </button>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-bg">
          <Image
            key={imgs[i]}
            src={imgs[i]}
            alt={`${project.title} screenshot ${i + 1}`}
            fill
            className="swap object-contain"
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
          {imgs.length > 1 && (
            <>
              <button
                onClick={prev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
              >
                <ChevronLeft />
              </button>
              <button
                onClick={next}
                aria-label="Next image"
                className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
              >
                <ChevronRight />
              </button>
            </>
          )}
        </div>

        {imgs.length > 1 && (
          <div className="mt-4 flex gap-2 overflow-x-auto">
            {imgs.map((src, n) => (
              <button
                key={src}
                onClick={() => setI(n)}
                aria-label={`Show image ${n + 1}`}
                className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition ${n === i ? "border-accent" : "border-transparent opacity-60 hover:opacity-100"}`}
              >
                <Image src={src} alt="" fill className="object-cover" sizes="96px" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Project list ---------- */
export default function Projects({ projects }: { projects: Project[] }) {
  const filters = ["All", "Enterprise", "Web apps", "Security"];
  const [f, setF] = useState("All");
  const [open, setOpen] = useState<Project | null>(null);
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
          const hasImages = !!p.images?.length;
          const clickable = hasImages || !!p.link;

          // Screenshots take priority; otherwise link; otherwise a plain card.
          const Card: React.ElementType = hasImages ? "div" : p.link ? "a" : "div";
          const extra = hasImages
            ? {
                role: "button",
                tabIndex: 0,
                onClick: () => setOpen(p),
                onKeyDown: (e: React.KeyboardEvent) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpen(p);
                  }
                },
                "aria-label": `View ${p.title} screenshots`,
              }
            : p.link
              ? { href: p.link, target: "_blank", rel: "noreferrer" }
              : {};

          return (
            <Card
              key={p.title}
              {...extra}
              onMouseMove={track}
              className={`swap group relative overflow-hidden rounded-2xl border border-line bg-card p-7 text-left transition ${
                clickable ? "cursor-pointer hover:border-accent" : ""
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
                  {!hasImages && p.link && (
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
                {hasImages && (
                  <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-muted transition group-hover:text-accent">
                    <Images size={16} /> View screenshots ({p.images!.length})
                  </p>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {open && <Gallery project={open} onClose={() => setOpen(null)} />}
    </>
  );
}
