import { useState } from "react"
import { ArrowUpRight, CodeXml } from "lucide-react"
import { projects, type Category } from "@/data/projects"

type Filter = "Tous" | "Front-end" | "Back-end" | "Full-stack"
const categoryMap: Record<Filter, Category | "Tous"> = {
  Tous: "Tous",
  "Front-end": "front",
  "Back-end": "back",
  "Full-stack": "fullstack",
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>("Tous")
  const selectedCategory = categoryMap[filter]
  const visibleProjects = selectedCategory === "Tous"
    ? projects
    : projects.filter((project) => project.category === selectedCategory)

  return (
    <section className="mx-auto max-w-[1180px] px-6 py-[60px] max-[600px]:px-4 max-[600px]:py-12" id="projets">
      <div className="mb-7 flex items-end justify-between gap-6 max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-4">
        <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">Réalisations</p><h2 className="m-0 font-display text-[clamp(36px,5vw,56px)] tracking-[-0.055em]">Projets sélectionnés</h2></div>
        <span className="whitespace-nowrap text-[13px] text-muted" aria-live="polite">
          {visibleProjects.length} {visibleProjects.length === 1 ? "projet" : "projets"}
        </span>
        <div className="flex flex-wrap gap-1.5" aria-label="Filtrer les projets">
          {(Object.keys(categoryMap) as Filter[]).map((label) => (
            <button
              type="button"
              key={label}
              className={`min-h-8 rounded-full px-3 text-xs transition-colors ${filter === label ? "bg-accent font-semibold text-[#181512]" : "bg-surface text-muted hover:bg-line hover:text-text"}`}
              aria-pressed={filter === label}
              onClick={() => setFilter(label)}
            >{label}</button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-12 gap-y-9 max-[900px]:grid-cols-1">
        {visibleProjects.map((project) => (
          <article className="flex flex-col rounded-[14px] bg-surface p-[22px]" key={project.id}>
            <div className="mb-3.5 font-display text-xs text-muted">{String(project.id).padStart(2, "0")}</div>
            <h3 className="mb-2.5 mt-0 max-w-[440px] font-display text-2xl tracking-[-0.035em]">{project.title}</h3>
            <p className="m-0 max-w-[520px] leading-relaxed text-muted">{project.description}</p>
            <div className="my-3.5 flex flex-wrap gap-x-2.5 gap-y-1.5">{project.tags.map((tag) => <span className="rounded-full
             bg-bg px-2 py-[5px] text-[11px] text-muted" key={tag}>{tag}</span>)}</div>
            <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
              {project.codeLink && <a className="inline-flex min-h-10 items-center gap-2
               rounded-lg border border-accent/50 bg-accent px-4 text-sm font-semibold 
               text-[#181512] no-underline shadow-sm transition-all hover:-translate-y-0.5 
               hover:border-accent hover:bg-[#d99a77] hover:shadow-md focus-visible:outline-2 
               focus-visible:outline-offset-2 focus-visible:outline-accent" href={project.codeLink}
                target="_blank" rel="noopener noreferrer"><CodeXml size={17} aria-hidden="true" />Code source<ArrowUpRight size={15} aria-hidden="true" /></a>}
              {project.demoLink && <a className="inline-flex min-h-10 items-center gap-1.5 rounded-lg 
              border border-line bg-bg px-4 text-sm font-semibold text-text no-underline
               transition-colors hover:border-accent hover:text-accent focus-visible:outline-2
                focus-visible:outline-offset-2 focus-visible:outline-accent" href={project.demoLink} 
                target="_blank" rel="noopener noreferrer">Démo<ArrowUpRight size={15} aria-hidden="true" /></a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
