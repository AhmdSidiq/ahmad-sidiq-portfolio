import type { IconType } from "react-icons";
import { FaCss3 } from "react-icons/fa";
import { DiMsqlServer } from "react-icons/di";
import { TbBrandCSharp, TbBrandVisualStudio, TbSql } from "react-icons/tb";
import {
  SiDotnet,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiKalilinux,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { Network, Search, Server, Webhook } from "lucide-react";

type Entry = { icon: IconType | typeof Webhook; color: string };

/**
 * Skill name (must match portfolio.ts exactly) -> icon + brand color.
 * To add a skill: import an icon and add one line below.
 * Use "var(--fg)" for logos that are black/white so they stay visible in both themes.
 */
export const skillIcons: Record<string, Entry> = {
  "C#": { icon: TbBrandCSharp, color: "#9b4f96" },
  JavaScript: { icon: SiJavascript, color: "#f7df1e" },
  TypeScript: { icon: SiTypescript, color: "#3178c6" },
  PHP: { icon: SiPhp, color: "#777bb4" },
  Python: { icon: SiPython, color: "#3776ab" },
  SQL: { icon: TbSql, color: "#e48e00" },

  "ASP.NET MVC": { icon: SiDotnet, color: "#7c5cff" },
  Laravel: { icon: SiLaravel, color: "#ff2d20" },
  "REST APIs": { icon: Webhook, color: "#10b981" },

  HTML: { icon: SiHtml5, color: "#e34f26" },
  CSS: { icon: FaCss3, color: "#1572b6" },
  React: { icon: SiReact, color: "#61dafb" },
  "Next.js": { icon: SiNextdotjs, color: "var(--fg)" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06b6d4" },

  "Microsoft SQL Server": { icon: DiMsqlServer, color: "#cc2927" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169e1" },
  MySQL: { icon: SiMysql, color: "#4479a1" },

  Git: { icon: SiGit, color: "#f05032" },
  "Visual Studio": { icon: TbBrandVisualStudio, color: "#8b6bd6" },
  SSMS: { icon: Server, color: "#cc2927" },
  Postman: { icon: SiPostman, color: "#ff6c37" },
  Jira: { icon: SiJira, color: "#2684ff" },

  "Digital Forensics (Autopsy)": { icon: Search, color: "#14b8a6" },
  "Kali Linux": { icon: SiKalilinux, color: "#557c94" },
};

export const fallbackIcon = { icon: Network, color: "var(--accent)" };
