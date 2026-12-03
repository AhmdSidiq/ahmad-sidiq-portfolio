import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-display" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--f-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono" });

export const metadata: Metadata = {
  title: "Ahmad Sidiq | Software Engineer",
  description:
    "Portfolio of Ahmad Sidiq, Software Engineer focused on full-stack development and software engineering.",
  keywords: ["Ahmad Sidiq", "Software Engineer", "Full-Stack Developer", "Next.js", "Web Development"],
  openGraph: {
    title: "Ahmad Sidiq | Software Engineer",
    description: "Projects, technical skills, and experience.",
    type: "website",
  },
};

// Sets the theme before first paint to avoid a flash. Dark is the default.
const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="light")document.documentElement.classList.add("dark")}catch(e){document.documentElement.classList.add("dark")}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
