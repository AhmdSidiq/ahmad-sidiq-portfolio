"use client";
import { useEffect, useRef, useState } from "react";

type Line = { cmd: string; out: string[] };

/** Interactive terminal. `data` maps a command name to its output lines. */
export default function Terminal({ data }: { data: Record<string, string[]> }) {
  const [hist, setHist] = useState<Line[]>([]);
  const [val, setVal] = useState("");
  const [typing, setTyping] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const commands = Object.keys(data);

  const run = (raw: string) => {
    const c = raw.trim().toLowerCase();
    if (!c) return;
    if (c === "clear") return setHist([]);
    setHist((h) => [...h, { cmd: c, out: data[c] ?? [`command not found: ${c}. Try "help".`] }]);
    setVal("");
  };

  // Intro: types "whoami" once, then hands control to the visitor.
  useEffect(() => {
    const word = "whoami";
    let i = 0;
    const id = setInterval(() => {
      i++;
      setVal(word.slice(0, i));
      if (i === word.length) {
        clearInterval(id);
        setTimeout(() => { run(word); setTyping(false); }, 350);
      }
    }, 110);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" });
  }, [hist]);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-2xl shadow-black/10 dark:shadow-black/40">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-3 rounded-full bg-red-400/80" />
        <span className="size-3 rounded-full bg-amber-400/80" />
        <span className="size-3 rounded-full bg-emerald-400/80" />
        <span className="ml-3 font-mono text-xs text-muted">visitor@portfolio ~ </span>
      </div>

      <div ref={box} className="h-72 overflow-y-auto px-5 py-4 font-mono text-[13px] leading-6" aria-live="polite">
        {hist.map((l, i) => (
          <div key={i} className="swap mb-3">
            <p><span className="text-accent">$</span> {l.cmd}</p>
            {l.out.map((o, j) => (
              <p key={j} className="whitespace-pre-wrap text-muted">{o}</p>
            ))}
          </div>
        ))}

        <form onSubmit={(e) => { e.preventDefault(); run(val); }} className="flex items-center gap-2">
          <span className="text-accent">$</span>
          <input
            value={val}
            onChange={(e) => setVal(e.target.value)}
            readOnly={typing}
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command"
            placeholder={typing ? "" : "type a command"}
            className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted/60"
          />
        </form>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
        {commands.filter((c) => c !== "whoami").map((c) => (
          <button
            key={c}
            onClick={() => run(c)}
            className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-muted transition hover:border-accent hover:text-accent"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
