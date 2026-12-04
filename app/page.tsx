import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ArrowUpRight, Mail } from "lucide-react";

import { portfolio as p } from "@/data/portfolio";
import Terminal from "@/components/Terminal";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import ThemeToggle from "@/components/ThemeToggle";
import CopyEmail from "@/components/CopyEmail";

const terminalData: Record<string, string[]> = {
  whoami: [p.name, p.role, p.introduction],
  help: ["Available commands:", "whoami  skills  projects  experience  education  contact  clear"],
  skills: Object.entries(p.skills).map(([k, v]) => `${k.padEnd(9)} ${v.join(", ")}`),
  projects: p.projects.map((x) => `${x.year.padEnd(10)} ${x.title}`),
  experience: [`${p.experience.role}, ${p.experience.company}`, `${p.experience.department} | ${p.experience.period}`],
  education: [`${p.education.degree}, ${p.education.university}`, `${p.education.period}`],
  contact: [p.email, p.github, p.linkedin],
};

const Hl = ({ children }: { children: React.ReactNode }) => <span className="font-medium text-accent">{children}</span>;
const nav = ["About", "Projects", "Skills", "Experience"];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="hidden items-center gap-8 text-sm text-muted md:flex">
            {nav.map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="transition hover:text-fg">
                {n}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href="#contact"
              className="rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition hover:bg-accent"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-24 pt-20 md:pt-28 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="rise font-mono text-sm text-accent" style={{ animationDelay: "0ms" }}>
            {p.name} / {p.role}
          </p>
          <h1
            className="rise mt-5 font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl"
            style={{ animationDelay: "120ms" }}
          >
            Software that solves real-world problems.
          </h1>
          <p className="rise mt-7 max-w-xl text-lg leading-8 text-muted" style={{ animationDelay: "240ms" }}>
            {p.introduction}
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "360ms" }}>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg transition hover:opacity-90"
            >
              See the projects <ArrowUpRight size={16} />
            </a>
            <div className="flex items-center gap-5 text-muted">
              <a href={p.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <FaGithub size={21} className="transition hover:text-fg" />
              </a>
              <a href={p.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedin size={21} className="transition hover:text-fg" />
              </a>
              <a href={`mailto:${p.email}`} aria-label="Email">
                <Mail size={21} className="transition hover:text-fg" />
              </a>
            </div>
          </div>
        </div>

        <div className="rise" style={{ animationDelay: "480ms" }}>
          <Terminal data={terminalData} />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="border-y border-line bg-card/50">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-[320px_1fr]">
          <div className="relative aspect-[3/4] w-full max-w-xs overflow-hidden rounded-3xl border border-line">
            <Image
              src="/images/profile.jpg"
              alt="Ahmad Sidiq, Software Engineer"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 320px"
            />
          </div>
          <div>
            <h2 className="font-display text-4xl font-semibold tracking-tight">About me</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              Software Developer with a Bachelor's degree in Informatics from President University. Hands-on experience
              in enterprise application development, full-stack web platforms, and cybersecurity systems. Skilled in
              building workflow-driven applications, database-driven features, and responsive web interfaces using{" "}
              <Hl>C#</Hl>, <Hl>PHP</Hl>, <Hl>ASP.NET MVC</Hl>, and <Hl>Laravel</Hl>. Interested in developing reliable,
              scalable software solutions and solving real-world technical challenges.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="font-display text-4xl font-semibold tracking-tight">Projects</h2>
        <p className="mb-8 mt-3 max-w-xl text-muted">
          Internal enterprise systems, learning platforms and a security game.
        </p>
        <Projects projects={p.projects} />
      </section>

      {/* SKILLS */}
      <section id="skills" className="border-y border-line bg-card/50">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="mb-10 font-display text-4xl font-semibold tracking-tight">Skills</h2>
          <Skills skills={p.skills} />
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION */}
      <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="font-display text-4xl font-semibold tracking-tight">Experience and education</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            {
              when: p.experience.period,
              title: p.experience.role,
              org: p.experience.company,
              extra: p.experience.department,
              logo: p.experience.logo,
            },
            {
              when: p.education.period,
              title: p.education.degree,
              org: p.education.university,
              logo: p.education.logo,
            },
          ].map((x) => (
            <div key={x.title} className="rounded-2xl border border-line bg-card p-8">
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-sm text-accent">{x.when}</p>
                <div className="grid h-14 w-24 shrink-0 place-items-center rounded-xl bg-white ring-1 ring-line">
                  <Image
                    src={x.logo}
                    alt={`${x.org} logo`}
                    width={80}
                    height={40}
                    className="h-10 w-20 object-contain"
                  />
                </div>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold">{x.title}</h3>
              <p className="mt-2 text-muted">{x.org}</p>
              <p className="mt-1 text-sm text-muted">{x.extra}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="border-t border-line bg-card/50">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <h2 className="max-w-3xl font-display text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
            Contact
          </h2>
          <a
            href={`mailto:${p.email}`}
            className="mt-8 inline-block break-all font-display text-2xl text-accent underline-offset-8 hover:underline md:text-3xl"
          >
            {p.email}
          </a>
          <div className="mt-8">
            <CopyEmail email={p.email} />
          </div>
        </div>
      </section>

      <footer className="border-t border-line">
        <p className="mx-auto max-w-6xl px-6 py-8 text-sm text-muted">© 2026 Ahmad Sidiq. All rights reserved.</p>
      </footer>
    </main>
  );
}
