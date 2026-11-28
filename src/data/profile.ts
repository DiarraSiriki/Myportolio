export type Social = {
  label: string
  href: string
  icon: "github" | "mail"
}

export const socials: Social[] = [
  { label: "GitHub", href: "https://github.com/DiarraSiriki", icon: "github" },
  { label: "E-mail", href: "mailto:sdiarrassouba075@gmail.com", icon: "mail" },
]

export const profile = {
  name: "Diarrassouba",
  title: "Développeur front-end et back-end",
  subtitle: "Développement d'interfaces React et d'API NestJS avec PostgreSQL",
  location: "Côte d'Ivoire",
  email: "sdiarrassouba075@gmail.com",
  gitHub: "https://github.com/DiarraSiriki",
}

// Technologies par catégorie
export const frontTech = ["HTML", "CSS", "Tailwind CSS", "JavaScript", "TypeScript", "React", "shadcn/ui"]
export const backTech = ["Node.js", "Bun", "Express.js", "NestJS", "Prisma", "PostgreSQL", "SQLite"]
export const toolsTech = ["Docker", "Docker Compose", "GitHub", "Linux"]