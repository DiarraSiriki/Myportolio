export type Category = "front" | "back" | "fullstack"

export type Project = {
  id: number
  title: string
  description: string
  category: Category
  tags: string[]
  codeLink?: string
  demoLink?: string
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Gestion d'école (NestJS + React)",
    description: "Une application pour gérer une école, avec des espaces adaptés aux administrateurs, enseignants et étudiants.",
    category: "fullstack",
    tags: ["NestJS", "React", "Better Auth", "Prisma", "PostgreSQL"],
    codeLink: "https://github.com/DiarraSiriki/school-managment-nestjs_react",
  },
  {
    id: 2,
    title: "API de gestion de tâches",
    description: "Une API pour organiser des tâches, avec authentification et validation des données.",
    category: "back",
    tags: ["NestJS", "Prisma", "PostgreSQL", "Zod", "Better Auth"],
    codeLink: "https://github.com/DiarraSiriki/tasks-final",
  },
  {
    id: 3,
    title: "Ce portfolio",
    description: "Ce site, que je construis avec React et TypeScript pour présenter mon travail.",
    category: "front",
    tags: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    demoLink: "https://myportolio.sdiarrassouba075.workers.dev",
  },
]