import type { IconType } from "react-icons"
import {
  SiBun,
  SiCss,
  SiDocker,
  SiExpress,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiNestjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiShadcnui,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si"

const technologyIcons: Record<string, { icon: IconType; color: string }> = {
  HTML: { icon: SiHtml5, color: "#e34f26" },
  CSS: { icon: SiCss, color: "#1572b6" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06b6d4" },
  JavaScript: { icon: SiJavascript, color: "#f7df1e" },
  TypeScript: { icon: SiTypescript, color: "#3178c6" },
  React: { icon: SiReact, color: "#61dafb" },
  "shadcn/ui": { icon: SiShadcnui, color: "#ffffff" },
  "Node.js": { icon: SiNodedotjs, color: "#339933" },
  Bun: { icon: SiBun, color: "#fbf0df" },
  "Express.js": { icon: SiExpress, color: "#ffffff" },
  NestJS: { icon: SiNestjs, color: "#e0234e" },
  Prisma: { icon: SiPrisma, color: "#5a67d8" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169e1" },
  SQLite: { icon: SiSqlite, color: "#003b57" },
  Docker: { icon: SiDocker, color: "#2496ed" },
  "Docker Compose": { icon: SiDocker, color: "#2496ed" },
  GitHub: { icon: SiGithub, color: "#ffffff" },
  Linux: { icon: SiLinux, color: "#fcc624" },
}

export function TechnologyIcon({ name, className }: { name: string; className: string }) {
  const technology = technologyIcons[name]
  const Icon = technology.icon

  return <Icon className={className} color={technology.color} aria-hidden="true" />
}
